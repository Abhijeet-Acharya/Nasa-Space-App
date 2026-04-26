import React from 'react';
import './GlowBox.css';

const GlowBox = ({ 
  children, 
  color = 'cyan',
  intensity = 'medium',
  animated = true,
  className = '',
  ...props 
}) => {
  return (
    <div 
      className={`glow-box glow-${color} intensity-${intensity} ${animated ? 'animated' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlowBox;
