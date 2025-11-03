/**
 * Componente: Loader
 * Descripción: Indicador de carga animado
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
}

export default function Loader({ size = 'md', text, fullScreen = false }: LoaderProps) {
  const sizes = {
    sm: 24,
    md: 32,
    lg: 48,
  };

  const icon = (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <Loader2 size={sizes[size]} className="text-primary" />
    </motion.div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-bg-main/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="flex flex-col items-center gap-4">
          {icon}
          {text && <p className="text-text-secondary">{text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      {icon}
      {text && <p className="text-text-secondary text-sm">{text}</p>}
    </div>
  );
}

