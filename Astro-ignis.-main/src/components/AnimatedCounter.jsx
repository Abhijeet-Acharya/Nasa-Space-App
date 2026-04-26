import React, { useState, useEffect } from 'react';
import './AnimatedCounter.css';

const AnimatedCounter = ({ 
  value, 
  duration = 1500,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = ''
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = value / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current * Math.pow(10, decimals)) / Math.pow(10, decimals));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration, decimals]);

  return (
    <div className={`animated-counter ${className}`}>
      <span className="counter-value">
        {prefix}{displayValue.toFixed(decimals)}{suffix}
      </span>
    </div>
  );
};

export default AnimatedCounter;
