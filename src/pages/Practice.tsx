/**
 * Página: Practice
 * Descripción: Pantalla principal para practicar entrevistas técnicas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle } from 'lucide-react';
import { getRandomQuestion } from '../data/questionsData';
import { Question } from '../types/question.types';
import { useEvaluation } from '../hooks/useEvaluation';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Loader from '../components/ui/Loader';
import FeedbackCard from '../components/feedback/FeedbackCard';

export default function Practice() {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const { evaluate, preload, reset, isEvaluating, evaluation, error } = useEvaluation();

  useEffect(() => {
    // Pre-cargar modelo de IA
    preload();
    // Cargar primera pregunta
    loadNewQuestion();
  }, []);

  const loadNewQuestion = () => {
    const question = getRandomQuestion();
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
        {/* Question Card */}
        <Card animated className="mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Sparkles className="text-primary" size={24} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm rounded-full">
                  {currentQuestion.category}
                </span>
                <span className="px-3 py-1 bg-slate-700 text-text-secondary text-sm rounded-full">
                  Dificultad: {currentQuestion.difficulty}/5
                </span>
              </div>
              <h2 className="text-2xl font-bold text-text-main">
                {currentQuestion.text}
              </h2>
            </div>
          </div>
        </Card>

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

          {isEvaluating && (
            <div className="mt-4">
              <Loader text="Analizando tu respuesta con IA..." />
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

