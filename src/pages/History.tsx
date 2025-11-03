/**
 * Página: History
 * Descripción: Muestra el historial completo de evaluaciones
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Star, Calendar, BookOpen } from 'lucide-react';
import { useHistory } from '../hooks/useHistory';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import type { SavedEvaluation } from '../types/evaluation.types';

export default function History() {
  const { evaluations, history, clear, getStats } = useHistory();
  const [showClearModal, setShowClearModal] = useState(false);
  const [selectedEvaluation, setSelectedEvaluation] = useState<SavedEvaluation | null>(null);

  const stats = getStats();

  const handleClear = () => {
    clear();
    setShowClearModal(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-text-main">Historial de Prácticas</h1>
          {evaluations.length > 0 && (
            <Button
              variant="danger"
              onClick={() => setShowClearModal(true)}
              icon={Trash2}
            >
              Limpiar Historial
            </Button>
          )}
        </div>

        {/* Stats Cards */}
        {evaluations.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/20 rounded-xl">
                  <BookOpen className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">Total Respondidas</p>
                  <p className="text-2xl font-bold text-text-main">{stats.total}</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/20 rounded-xl">
                  <Star className="text-secondary" size={24} />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">Puntuación Promedio</p>
                  <p className="text-2xl font-bold text-text-main">
                    {history.averageScore.toFixed(1)}/5
                  </p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent-correct/20 rounded-xl">
                  <Calendar className="text-accent-correct" size={24} />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">Última Actualización</p>
                  <p className="text-sm font-semibold text-text-main">
                    {formatDate(history.lastUpdated)}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Evaluations List */}
        {evaluations.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <BookOpen className="mx-auto text-text-secondary mb-4" size={48} />
              <h3 className="text-xl font-semibold text-text-main mb-2">
                No hay evaluaciones todavía
              </h3>
              <p className="text-text-secondary">
                Comienza a practicar para ver tu historial aquí
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {evaluations
              .slice()
              .reverse()
              .map((evaluation, index) => (
                <motion.div
                  key={evaluation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    onClick={() => setSelectedEvaluation(evaluation)}
                    className="cursor-pointer hover:border-primary transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm rounded-full">
                            {evaluation.category || 'Sin categoría'}
                          </span>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={16}
                                className={
                                  i < evaluation.score
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-text-secondary'
                                }
                              />
                            ))}
                          </div>
                          <span className="font-bold text-text-main">
                            {evaluation.score}/5
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-text-main mb-2">
                          {evaluation.question}
                        </h3>
                        <p className="text-text-secondary line-clamp-2 mb-2">
                          {evaluation.userAnswer}
                        </p>
                        <p className="text-sm text-text-secondary flex items-center gap-2">
                          <Calendar size={14} />
                          {formatDate(evaluation.timestamp)}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
          </div>
        )}

        {/* Clear Confirmation Modal */}
        <Modal
          isOpen={showClearModal}
          onClose={() => setShowClearModal(false)}
          title="Limpiar Historial"
          size="sm"
        >
          <p className="text-text-secondary mb-6">
            ¿Estás seguro de que deseas eliminar todo el historial? Esta acción no se puede deshacer.
          </p>
          <div className="flex gap-4 justify-end">
            <Button
              variant="outline"
              onClick={() => setShowClearModal(false)}
            >
              Cancelar
            </Button>
            <Button variant="danger" onClick={handleClear}>
              Eliminar Todo
            </Button>
          </div>
        </Modal>

        {/* Evaluation Detail Modal */}
        <Modal
          isOpen={!!selectedEvaluation}
          onClose={() => setSelectedEvaluation(null)}
          title="Detalles de la Evaluación"
          size="lg"
        >
          {selectedEvaluation && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-text-secondary mb-1">Pregunta</p>
                <p className="text-text-main">{selectedEvaluation.question}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-text-secondary mb-1">Tu Respuesta</p>
                <p className="text-text-secondary">{selectedEvaluation.userAnswer}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-text-secondary mb-1">Retroalimentación</p>
                <p className="text-text-secondary">{selectedEvaluation.feedback}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
                <div>
                  <p className="text-sm font-medium text-text-secondary mb-1">Puntuación</p>
                  <p className="text-xl font-bold text-text-main">
                    {selectedEvaluation.score}/5
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-secondary mb-1">Confianza</p>
                  <p className="text-xl font-bold text-text-main">
                    {(selectedEvaluation.confidence * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

