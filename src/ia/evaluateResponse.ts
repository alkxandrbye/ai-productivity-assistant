/**
 * Módulo: evaluateResponse.ts
 * Descripción: Evalúa respuestas técnicas de los usuarios usando Transformers.js sin conexión
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { keywordSets } from '../data/questionsData';
import type { EvaluationResult } from '../types/evaluation.types';
import { loadTransformersSafely } from '../utils/safeTransformers';

// Variables globales para el módulo
let pipeline: any = null;
let env: any = null;
let transformersInitialized = false;

// Inicializar Transformers.js de forma segura
async function initializeTransformers() {
  if (transformersInitialized) return true;

  try {
    console.log('🔄 Intentando inicializar Transformers.js...');
    
    // Usar el cargador seguro que maneja errores de ONNX Runtime
    const transformersModule = await loadTransformersSafely();
    
    if (!transformersModule) {
      console.warn('⚠️ Transformers.js no disponible');
      return false;
    }
    
    pipeline = transformersModule.pipeline;
    env = transformersModule.env;

    if (!pipeline || !env) {
      console.warn('⚠️ Transformers.js no se inicializó correctamente');
      return false;
    }

    transformersInitialized = true;
    console.log('✅ Transformers.js inicializado correctamente');
    return true;
  } catch (error: any) {
    console.error('❌ Error inicializando Transformers.js:', error.message || error);
    transformersInitialized = false;
    return false;
  }
}

// Cache para el modelo (evita recargarlo cada vez)
let classifierCache: any = null;

/**
 * Carga el modelo de IA de análisis de sentimiento
 * @returns Pipeline de clasificación de texto o null si falla
 */
async function loadModel() {
  // Si ya está cargado, retornarlo
  if (classifierCache) {
    return classifierCache;
  }

  // Inicializar Transformers.js primero
  const initialized = await initializeTransformers();
  if (!initialized || !pipeline) {
    console.warn('⚠️ Transformers.js no disponible, usando evaluación por keywords');
    return null;
  }

  try {
    console.log('🚀 Iniciando carga del modelo de IA...');
    
    // Esperar más tiempo para asegurar que ONNX Runtime esté completamente listo
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Cargar el modelo cuantizado (más pequeño, ~67MB)
    // Usar un timeout más largo para la primera carga
    const modelPromise = pipeline(
      'text-classification',
      'Xenova/distilbert-base-uncased-finetuned-sst-2-english',
      {
        quantized: true,
        progress_callback: (progress: any) => {
          if (progress?.status === 'downloading' && progress?.progress !== undefined) {
            const percent = Math.round(progress.progress * 100);
            console.log(`📥 Descargando modelo: ${percent}%`);
          } else if (progress?.status === 'loading') {
            console.log('⚙️ Preparando modelo...');
          }
        }
      }
    );

    // Añadir timeout para evitar que se cuelgue
    classifierCache = await Promise.race([
      modelPromise,
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout cargando modelo')), 60000)
      )
    ]);
    
    console.log('✅ Modelo de IA cargado exitosamente');
    return classifierCache;
  } catch (error: any) {
    const errorMsg = error?.message || String(error);
    
    // Capturar específicamente errores de ONNX Runtime
    if (errorMsg.includes('registerBackend') || 
        errorMsg.includes('Cannot read properties') ||
        errorMsg.includes('ort-web')) {
      console.warn('⚠️ ONNX Runtime no disponible - usando evaluación por keywords');
    } else {
      console.error('❌ Error cargando modelo de IA:', errorMsg);
      console.warn('⚠️ Usando evaluación por keywords como fallback');
    }
    
    // Limpiar cache para permitir reintentos
    classifierCache = null;
    return null;
  }
}

/**
 * Evalúa una respuesta técnica y genera retroalimentación automática
 * 
 * Proceso:
 * 1. Compara la respuesta con palabras clave esperadas
 * 2. Analiza el tono/sentimiento con el modelo de IA
 * 3. Combina ambos factores para calcular puntuación (1-5)
 * 4. Genera retroalimentación textual amigable
 * 
 * @param question - Pregunta planteada al usuario
 * @param userAnswer - Respuesta escrita por el usuario
 * @returns Promise con resultado de evaluación (score, feedback, confidence)
 */
export async function evaluateResponse(
  question: string,
  userAnswer: string
): Promise<EvaluationResult> {
  if (!userAnswer || userAnswer.trim().length === 0) {
    return {
      score: 1,
      feedback: 'Por favor, proporciona una respuesta antes de evaluar.',
      confidence: 0.1,
    };
  }

  try {
    // 1. Obtener keywords esperadas según la pregunta
    const expectedKeywords = keywordSets[question] || [];
    
    // 2. Calcular coincidencias simples con las palabras clave
    const userAnswerLower = userAnswer.toLowerCase();
    const matches = expectedKeywords.filter(keyword =>
      userAnswerLower.includes(keyword.toLowerCase())
    );

    const keywordScore = expectedKeywords.length > 0
      ? matches.length / expectedKeywords.length
      : 0.5; // Si no hay keywords, usar valor neutral

    // 3. Cargar y usar el modelo de IA para análisis de sentimiento
    let sentimentLabel = 'POSITIVE';
    let confidence = 0.7; // Valor por defecto
    
    const classifier = await loadModel();
    if (classifier) {
      try {
        const sentimentResult = await classifier(userAnswer);
        if (sentimentResult && sentimentResult[0]) {
          sentimentLabel = sentimentResult[0].label; // POSITIVE / NEGATIVE
          confidence = sentimentResult[0].score;
        }
      } catch (modelError) {
        console.warn('Error usando modelo de IA, usando valores por defecto:', modelError);
        // Si falla el modelo, usar valores neutrales basados solo en keywords
        if (keywordScore > 0.6) {
          sentimentLabel = 'POSITIVE';
          confidence = 0.7;
        } else {
          sentimentLabel = 'NEGATIVE';
          confidence = 0.4;
        }
      }
    } else {
      // Modelo no disponible, usar valores basados en keywords
      if (keywordScore > 0.6) {
        sentimentLabel = 'POSITIVE';
        confidence = 0.7;
      } else {
        sentimentLabel = 'NEGATIVE';
        confidence = 0.4;
      }
    }

    // 4. Calcular puntaje final
    // Usar principalmente keywords (80%) y considerar la longitud de la respuesta (20%)
    // El sentimiento NO se usa directamente porque no es adecuado para respuestas técnicas
    
    // Calcular score basado en keywords (escala 0-5)
    let baseScore = keywordScore * 5;
    
    // Ajustar según la longitud de la respuesta (respuestas más largas tienden a ser más completas)
    const answerLength = userAnswer.trim().length;
    const lengthBonus = Math.min(1, answerLength / 200); // Bonus hasta 1 punto si la respuesta es suficientemente larga
    
    // Calcular score final
    let score = baseScore + lengthBonus;
    
    // Si el modelo de IA está disponible y el sentimiento es POSITIVE, dar un pequeño bonus
    // PERO solo si ya hay keywords encontradas (para evitar falsos positivos)
    if (classifier && sentimentLabel === 'POSITIVE' && matches.length > 0 && keywordScore > 0.3) {
      score = Math.min(5, score + 0.5); // Bonus pequeño
    }
    
    // Si el sentimiento es NEGATIVE PERO hay keywords encontradas, 
    // puede ser una respuesta técnica correcta con tono negativo (ej: "no funciona así...")
    // NO penalizar si hay keywords suficientes
    if (classifier && sentimentLabel === 'NEGATIVE' && matches.length === 0 && keywordScore < 0.3) {
      // Solo penalizar si NO hay keywords - puede ser una respuesta realmente negativa/incompleta
      score = Math.max(1, score - 0.5);
    }
    
    // Redondear y asegurar rango 1-5
    score = Math.max(1, Math.min(5, Math.round(score)));
    
    // Log para debugging (solo en desarrollo)
    if (import.meta.env.DEV) {
      console.log('📊 Evaluación detallada:', {
        keywordScore: keywordScore.toFixed(2),
        matches: matches.length,
        totalKeywords: expectedKeywords.length,
        answerLength,
        sentimentLabel,
        confidence: confidence.toFixed(2),
        finalScore: score
      });
    }

    // 5. Generar retroalimentación textual más específica y útil
    let feedback = '';
    const missingKeywords = expectedKeywords.filter(kw => !userAnswerLower.includes(kw.toLowerCase()));
    
    if (score >= 4.5) {
      if (matches.length > 0) {
        feedback = `¡Excelente respuesta! 🎉 Has demostrado un entendimiento sólido del tema. Mencionaste ${matches.length} de ${expectedKeywords.length} conceptos clave: ${matches.slice(0, 3).join(', ')}${matches.length > 3 ? '...' : ''}.`;
      } else {
        feedback = `Tu respuesta es buena y muestra comprensión general del tema. Para llegar a excelente, considera mencionar conceptos técnicos específicos como: ${expectedKeywords.slice(0, 3).join(', ')}.`;
      }
    } else if (score >= 4) {
      feedback = `¡Buena respuesta! Has cubierto varios aspectos importantes. Mencionaste ${matches.length} de ${expectedKeywords.length} conceptos clave. Para mejorar aún más, podrías profundizar en: ${missingKeywords.slice(0, 2).join(', ')}.`;
    } else if (score >= 3) {
      feedback = `Tu respuesta muestra un entendimiento básico. Mencionaste ${matches.length > 0 ? matches.length + ' concepto' + (matches.length > 1 ? 's' : '') + ' clave: ' + matches.slice(0, 2).join(', ') : 'algunos conceptos'}. Para mejorar, considera mencionar: ${missingKeywords.slice(0, 3).join(', ')}.`;
    } else if (score >= 2) {
      feedback = `Tu respuesta necesita más desarrollo técnico. Mencionaste ${matches.length} de ${expectedKeywords.length} conceptos clave esperados. Te recomiendo estudiar y mencionar conceptos como: ${expectedKeywords.slice(0, 4).join(', ')}.`;
    } else {
      feedback = `Tu respuesta está incompleta. Solo mencionaste ${matches.length} de ${expectedKeywords.length} conceptos clave esperados. Estudia los fundamentos: ${expectedKeywords.slice(0, 4).join(', ')}. Sigue practicando.`;
    }
    
    // Agregar información adicional si la respuesta es muy corta
    if (answerLength < 50 && score < 3) {
      feedback += ` Tu respuesta es muy breve (${answerLength} caracteres). Intenta explicar con más detalle los conceptos.`;
    }

    return {
      score,
      feedback,
      confidence: Number(confidence.toFixed(2)),
    };
  } catch (error) {
    console.error('Error en evaluación:', error);
    
    // Fallback: evaluación simple basada solo en keywords
    const expectedKeywords = keywordSets[question] || [];
    const userAnswerLower = userAnswer.toLowerCase();
    const matches = expectedKeywords.filter(keyword =>
      userAnswerLower.includes(keyword.toLowerCase())
    );
    
    const simpleScore = expectedKeywords.length > 0
      ? Math.max(1, Math.min(5, Math.round((matches.length / expectedKeywords.length) * 5)))
      : 3;

    return {
      score: simpleScore,
      feedback: `Evaluación básica: ${matches.length} de ${expectedKeywords.length} conceptos clave mencionados. Para una evaluación más precisa, el modelo de IA necesita estar disponible.`,
      confidence: 0.5,
    };
  }
}

/**
 * Pre-carga el modelo de IA para mejorar la experiencia del usuario
 * Útil llamar esto cuando la app inicia o cuando el usuario navega a Practice
 * 
 * @returns true si el modelo se cargó exitosamente, false en caso contrario
 */
export async function preloadModel(): Promise<boolean> {
  try {
    const model = await loadModel();
    if (model) {
      console.log('Modelo de IA pre-cargado exitosamente');
      return true;
    }
    return false;
  } catch (error) {
    console.warn('No se pudo pre-cargar el modelo (usando evaluación por keywords):', error);
    return false;
  }
}

/**
 * Verifica si el modelo está cargado
 */
export function isModelLoaded(): boolean {
  return classifierCache !== null;
}

