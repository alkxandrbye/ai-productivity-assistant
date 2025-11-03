/**
 * Página: Practice
 * Descripción: Pantalla principal para practicar entrevistas técnicas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Filter } from 'lucide-react';
import { getRandomQuestion, getQuestionsByCategory, getAllCategories } from '../data/questionsData';
import type { Question } from '../types/question.types';
import { useEvaluation } from '../hooks/useEvaluation';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import QuestionCard from '../components/ui/QuestionCard';
import Loader from '../components/ui/Loader';
import FeedbackCard from '../components/feedback/FeedbackCard';

export default function Practice() {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const categories = ['todas', ...getAllCategories()];
  const { evaluate, preload, reset, isEvaluating, isLoadingModel, modelLoaded, evaluation, error } = useEvaluation();

  useEffect(() => {
    // Pre-cargar modelo de IA
    preload();
    // Cargar primera pregunta
    loadNewQuestion();
  }, []);

  const loadNewQuestion = () => {
    let question: Question;
    
    if (selectedCategory === 'todas') {
      question = getRandomQuestion();
    } else {
      const categoryQuestions = getQuestionsByCategory(selectedCategory);
      if (categoryQuestions.length === 0) {
        // Si no hay preguntas en la categoría, usar todas
        question = getRandomQuestion();
      } else {
        const randomIndex = Math.floor(Math.random() * categoryQuestions.length);
        question = categoryQuestions[randomIndex];
      }
    }
    
    setCurrentQuestion(question);
    setUserAnswer('');
    reset();
  };

  const handleEvaluate = async () => {
    if (!currentQuestion) return;

    try {
      await evaluate(currentQuestion, userAnswer);
    } catch (err) {
      console.error('Error evaluando:', err);
    }
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <Loader text="Cargando pregunta..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Selector */}
        <Card className="mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="text-text-secondary" size={20} />
              <span className="text-text-secondary font-medium">Categoría:</span>
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                // Cargar nueva pregunta cuando cambia la categoría
                setTimeout(() => {
                  const category = e.target.value;
                  let question: Question;
                  
                  if (category === 'todas') {
                    question = getRandomQuestion();
                  } else {
                    const categoryQuestions = getQuestionsByCategory(category);
                    if (categoryQuestions.length === 0) {
                      question = getRandomQuestion();
                    } else {
                      const randomIndex = Math.floor(Math.random() * categoryQuestions.length);
                      question = categoryQuestions[randomIndex];
                    }
                  }
                  
                  setCurrentQuestion(question);
                  setUserAnswer('');
                  reset();
                }, 0);
              }}
              className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-text-main focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'todas' ? 'Todas las categorías' : cat}
                </option>
              ))}
            </select>
          </div>
        </Card>

        {/* Question Card */}
        <QuestionCard question={currentQuestion} className="mb-6" />

        {/* Answer Input */}
        <Card animated className="mb-6">
          <label className="block mb-3">
            <span className="text-lg font-semibold text-text-main mb-2 block">
              Tu Respuesta
            </span>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Escribe tu respuesta aquí..."
              className="w-full min-h-[200px] p-4 bg-slate-900 border border-slate-700 rounded-xl text-text-main placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              disabled={isEvaluating}
            />
          </label>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-3 bg-accent-error/20 border border-accent-error rounded-lg text-accent-error text-sm mb-4"
            >
              {error}
            </motion.div>
          )}

          <div className="flex gap-4">
            <Button
              onClick={handleEvaluate}
              disabled={isEvaluating || !userAnswer.trim()}
              icon={CheckCircle}
              fullWidth
            >
              {isEvaluating ? 'Evaluando...' : 'Evaluar Respuesta'}
            </Button>
            <Button
              onClick={loadNewQuestion}
              variant="outline"
              disabled={isEvaluating}
            >
              Nueva Pregunta
            </Button>
          </div>

          {isLoadingModel && (
            <div className="mt-4 p-4 bg-secondary/20 border border-secondary rounded-xl">
              <Loader text="Cargando modelo de IA (puede tardar 10-30 segundos la primera vez)..." />
              <p className="text-xs text-text-secondary mt-2 text-center">
                Descargando ~67MB desde Hugging Face CDN
              </p>
            </div>
          )}

          {isEvaluating && (
            <div className="mt-4">
              <Loader text={modelLoaded ? "Analizando tu respuesta con IA..." : "Preparando modelo de IA..."} />
            </div>
          )}

          {modelLoaded && (
            <div className="mt-4 p-3 bg-accent-correct/20 border border-accent-correct rounded-lg text-accent-correct text-sm">
              <p className="font-medium mb-1">✅ Modelo de IA cargado</p>
              <p className="text-xs">La evaluación usará inteligencia artificial para análisis avanzado de tu respuesta.</p>
            </div>
          )}

          {!modelLoaded && !isLoadingModel && (
            <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-500 rounded-lg text-yellow-500">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="font-medium mb-1 text-sm">⚠️ Modelo de IA no disponible</p>
                  <p className="text-xs">La evaluación funcionará con método básico (análisis de palabras clave).</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => preload()}
                  disabled={isLoadingModel}
                >
                  Reintentar
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Feedback */}
        {evaluation && currentQuestion && (
          <FeedbackCard
            evaluation={evaluation}
            question={currentQuestion.text}
            userAnswer={userAnswer}
          />
        )}

        {/* Success Message */}
        {evaluation && evaluation.score >= 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 p-4 bg-accent-correct/20 border border-accent-correct rounded-xl flex items-center gap-3"
          >
            <CheckCircle className="text-accent-correct" size={24} />
            <p className="text-text-main">
              ¡Excelente! Tu respuesta ha sido guardada en el historial.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

