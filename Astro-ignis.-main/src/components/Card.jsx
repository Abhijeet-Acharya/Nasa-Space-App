import React from 'react';
import './Card.css';

const Card = ({ 
  children, 
  title,
  glow = 'cyan',
  className = '',
  ...props 
}) => {
  return (
    <div className={`card card-glow-${glow} ${className}`} {...props}>
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
    </div>
  );
};

export default Card;
