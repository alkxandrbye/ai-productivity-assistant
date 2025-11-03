/**
 * Módulo: questionsData.ts
 * Descripción: Banco de preguntas técnicas para entrevistas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import type { Question } from '../types/question.types';

/**
 * Conjunto de palabras clave esperadas por pregunta
 * Usado para la evaluación inicial antes del análisis de IA
 */
export const keywordSets: Record<string, string[]> = {
  '¿Qué es una promesa en JavaScript?': [
    'asincronía',
    'asynchronous',
    'resolve',
    'reject',
    'estado',
    'state',
    'objeto',
    'then',
    'catch',
    'pending',
    'fulfilled',
    'rejected'
  ],
  '¿Qué es un hook en React?': [
    'useState',
    'useEffect',
    'componente funcional',
    'functional component',
    'estado',
    'state',
    'ciclo de vida',
    'lifecycle',
    'custom hook'
  ],
  '¿Qué es una base de datos relacional?': [
    'tablas',
    'tables',
    'SQL',
    'relaciones',
    'relationships',
    'clave primaria',
    'primary key',
    'clave foránea',
    'foreign key',
    'normalización',
    'normalization'
  ],
  '¿Qué es el closure en JavaScript?': [
    'función',
    'function',
    'scope',
    'ámbito',
    'variable',
    'acceso',
    'access',
    'privada',
    'private',
    'encapsulación'
  ],
  '¿Cuál es la diferencia entre let, const y var?': [
    'scope',
    'ámbito',
    'block',
    'bloque',
    'hoisting',
    'elevación',
    'redeclaración',
    'redeclaration',
    'inmutabilidad',
    'immutability'
  ],
  '¿Qué es el Virtual DOM en React?': [
    'representación',
    'representation',
    'eficiencia',
    'efficiency',
    'renderizado',
    'rendering',
    'diffing',
    'actualización',
    'update',
    'optimización'
  ],
  '¿Qué es REST API?': [
    'HTTP',
    'métodos',
    'methods',
    'GET',
    'POST',
    'PUT',
    'DELETE',
    'stateless',
    'sin estado',
    'recurso',
    'resource',
    'endpoint'
  ],
  '¿Qué es una función pura?': [
    'determinística',
    'deterministic',
    'side effects',
    'efectos secundarios',
    'mismo input',
    'same input',
    'mismo output',
    'same output',
    'predictible'
  ],
};

/**
 * Banco de preguntas técnicas completas
 */
export const questions: Question[] = [
  {
    id: '1',
    text: '¿Qué es una promesa en JavaScript?',
    category: 'JavaScript',
    difficulty: 2,
    keywords: keywordSets['¿Qué es una promesa en JavaScript?'] || [],
    modelAnswer: 'Una promesa es un objeto que representa la eventual finalización o falla de una operación asíncrona. Tiene tres estados: pending, fulfilled y rejected. Permite manejar operaciones asíncronas de manera más elegante que los callbacks.'
  },
  {
    id: '2',
    text: '¿Qué es un hook en React?',
    category: 'React',
    difficulty: 2,
    keywords: keywordSets['¿Qué es un hook en React?'] || [],
    modelAnswer: 'Los hooks son funciones especiales que permiten "engancharse" al estado y características del ciclo de vida de React desde componentes funcionales. Permiten reutilizar lógica con estado entre componentes sin cambiar la jerarquía del componente.'
  },
  {
    id: '3',
    text: '¿Qué es una base de datos relacional?',
    category: 'Bases de Datos',
    difficulty: 3,
    keywords: keywordSets['¿Qué es una base de datos relacional?'] || [],
    modelAnswer: 'Una base de datos relacional es un tipo de base de datos que organiza los datos en tablas relacionadas entre sí mediante claves primarias y foráneas. Utiliza el modelo relacional y SQL para consultar y manipular datos.'
  },
  {
    id: '4',
    text: '¿Qué es el closure en JavaScript?',
    category: 'JavaScript',
    difficulty: 3,
    keywords: keywordSets['¿Qué es el closure en JavaScript?'] || [],
    modelAnswer: 'Un closure es la combinación de una función y el entorno léxico en el que fue declarada. Permite que una función interna acceda a variables de su función externa incluso después de que la función externa haya terminado de ejecutarse.'
  },
  {
    id: '5',
    text: '¿Cuál es la diferencia entre let, const y var?',
    category: 'JavaScript',
    difficulty: 2,
    keywords: keywordSets['¿Cuál es la diferencia entre let, const y var?'] || [],
    modelAnswer: 'var tiene scope de función y se eleva (hoisting). let y const tienen scope de bloque. let permite reasignación, const no. const debe inicializarse al declararse. var permite redeclaración, let y const no.'
  },
  {
    id: '6',
    text: '¿Qué es el Virtual DOM en React?',
    category: 'React',
    difficulty: 3,
    keywords: keywordSets['¿Qué es el Virtual DOM en React?'] || [],
    modelAnswer: 'El Virtual DOM es una representación en memoria del DOM real. React lo usa para calcular los cambios necesarios antes de actualizar el DOM real, haciendo las actualizaciones más eficientes mediante un proceso llamado "diffing".'
  },
  {
    id: '7',
    text: '¿Qué es REST API?',
    category: 'Backend',
    difficulty: 2,
    keywords: keywordSets['¿Qué es REST API?'] || [],
    modelAnswer: 'REST (Representational State Transfer) es un estilo arquitectónico para diseñar APIs web. Utiliza métodos HTTP estándar (GET, POST, PUT, DELETE) y es stateless, lo que significa que cada petición contiene toda la información necesaria.'
  },
  {
    id: '8',
    text: '¿Qué es una función pura?',
    category: 'Programación',
    difficulty: 2,
    keywords: keywordSets['¿Qué es una función pura?'] || [],
    modelAnswer: 'Una función pura es una función que siempre devuelve el mismo resultado para los mismos argumentos y no tiene efectos secundarios. No depende de ni modifica variables fuera de su scope.'
  },
];

/**
 * Obtiene una pregunta aleatoria del banco
 */
export function getRandomQuestion(): Question {
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
}

/**
 * Obtiene preguntas por categoría
 */
export function getQuestionsByCategory(category: string): Question[] {
  return questions.filter(q => q.category === category);
}

/**
 * Obtiene todas las categorías disponibles
 */
export function getAllCategories(): string[] {
  return Array.from(new Set(questions.map(q => q.category)));
}

