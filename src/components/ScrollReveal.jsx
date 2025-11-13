import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ScrollReveal({ children, className = '', variant = 'up', delay = 0 }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.1 });

  const variantClasses = {
    up: 'scroll-reveal-up',
    scale: 'scroll-reveal-scale',
    fade: 'scroll-reveal',
    'slide-in-left': 'scroll-reveal-up', // Usa a mesma animação, mas pode ser customizada
    'slide-in-right': 'scroll-reveal-up'
  };

  const getTransform = () => {
    if (variant === 'slide-in-left') {
      return isVisible ? 'translateX(0)' : 'translateX(-40px)';
    }
    if (variant === 'slide-in-right') {
      return isVisible ? 'translateX(0)' : 'translateX(40px)';
    }
    return undefined;
  };

  return (
    <div
      ref={ref}
      className={`${variantClasses[variant]} ${isVisible ? 'revealed' : ''} ${className}`}
      style={{ 
        transitionDelay: `${delay}ms`,
        transform: getTransform()
      }}
    >
      {children}
    </div>
  );
}

