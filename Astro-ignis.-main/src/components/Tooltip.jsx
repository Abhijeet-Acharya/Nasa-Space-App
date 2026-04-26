import React, { useState } from 'react';
import './Tooltip.css';

const Tooltip = ({ 
  children, 
  text, 
  position = 'top',
  delay = 0,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className={`tooltip-wrapper ${className}`}>
      <div
        className="tooltip-trigger"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
      >
        {children}
      </div>
      {isVisible && (
        <div 
          className={`tooltip-content tooltip-${position}`}
          style={{ animationDelay: `${delay}ms` }}
        >
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
