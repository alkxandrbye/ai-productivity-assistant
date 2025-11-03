/**
 * Componente: Card
 * Descripción: Tarjeta reutilizable con bordes redondeados y sombras
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  animated?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = '',
  animated = true,
  onClick,
}: CardProps) {
  const baseStyles = 'bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-700';
  
  const content = (
    <div className={`${baseStyles} ${onClick ? 'cursor-pointer' : ''} ${className}`}>
      {children}
    </div>
  );

  if (!animated) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      {content}
    </motion.div>
  );
}

