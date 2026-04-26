import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ 
  size = 'md',
  color = 'cyan',
  message = '',
  className = ''
}) => {
  return (
    <div className={`spinner-container spinner-${size} ${className}`}>
      <div className={`spinner spinner-${color}`}>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      {message && <p className="spinner-message">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
