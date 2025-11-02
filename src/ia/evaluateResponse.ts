/**
 * Módulo: evaluateResponse.ts
 * Descripción: Evalúa respuestas técnicas de los usuarios usando Transformers.js sin conexión
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { pipeline } from '@xenova/transformers';
import { keywordSets } from '../data/questionsData';
import { EvaluationResult } from '../types/evaluation.types';

// Cache para el modelo (evita recargarlo cada vez)
let classifierCache: any = null;

/**
 * Carga el modelo de IA de análisis de sentimiento
 * @returns Pipeline de clasificación de texto
 */
async function loadModel() {
  if (classifierCache) {
    return classifierCache;
  }

  try {
    classifierCache = await pipeline(
      'text-classification',
      'Xenova/distilbert-base-uncased-finetuned-sst-2-english'
    );
    return classifierCache;
  } catch (error) {
    console.error('Error cargando modelo de IA:', error);
    throw new Error('No se pudo cargar el modelo de IA. Por favor, recarga la página.');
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
    const classifier = await loadModel();
    const sentimentResult = await classifier(userAnswer);
    const sentimentLabel = sentimentResult[0].label; // POSITIVE / NEGATIVE
    const confidence = sentimentResult[0].score;

    // 4. Calcular puntaje final ponderado
    // 70% peso en keywords, 30% en sentimiento
    let score = Math.round(((keywordScore * 0.7) + (confidence * 0.3)) * 5);
    
    // Ajustar según el sentimiento
    if (sentimentLabel === 'NEGATIVE') {
      score = Math.max(1, score - 1);
    } else if (sentimentLabel === 'POSITIVE' && keywordScore > 0.5) {
      score = Math.min(5, score + 1);
    }

    // Asegurar rango 1-5
    score = Math.max(1, Math.min(5, score));

    // 5. Generar retroalimentación textual
    let feedback = '';
    
    if (score >= 4) {
      if (matches.length > 0) {
        feedback = `¡Excelente respuesta! Has demostrado un buen entendimiento del tema. Mencionaste correctamente conceptos clave relacionados con ${question.toLowerCase()}.`;
      } else {
        feedback = `Tu respuesta es buena y muestra comprensión general. Podrías mencionar más detalles técnicos específicos para mejorar aún más.`;
      }
    } else if (score === 3) {
      feedback = `Tu respuesta muestra un entendimiento básico del concepto. Estás en el camino correcto, pero considera profundizar más en aspectos técnicos como ${expectedKeywords.slice(0, 2).join(', ')}.`;
    } else if (score === 2) {
      feedback = `Tu respuesta está incompleta o necesita más precisión técnica. Revisa conceptos fundamentales relacionados con ${expectedKeywords.slice(0, 3).join(', ')}.`;
    } else {
      feedback = `Tu respuesta necesita más desarrollo. Te recomiendo estudiar los conceptos básicos: ${expectedKeywords.slice(0, 3).join(', ')}. Sigue practicando para mejorar.`;
    }

    // Ajustar feedback según sentimiento
    if (sentimentLabel === 'NEGATIVE' && score <= 2) {
      feedback += ' Tu respuesta parece tener un tono confuso o negativo. Intenta ser más claro y específico.';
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
 */
export async function preloadModel(): Promise<void> {
  try {
    await loadModel();
    console.log('Modelo de IA pre-cargado exitosamente');
  } catch (error) {
    console.warn('No se pudo pre-cargar el modelo:', error);
  }
}

