import React from 'react';
import './DataDisplay.css';
import AnimatedCounter from './AnimatedCounter';
import Badge from './Badge';

const DataDisplay = ({ 
  label, 
  value, 
  unit = '',
  status = 'normal',
  icon = '◆',
  animated = true,
  className = ''
}) => {
  const statusClass = {
    normal: 'data-normal',
    warning: 'data-warning',
    critical: 'data-critical',
    success: 'data-success'
  }[status] || 'data-normal';

  return (
    <div className={`data-display ${statusClass} ${className}`}>
      <div className="data-header">
        <span className="data-icon">{icon}</span>
        <span className="data-label">{label}</span>
      </div>
      <div className="data-content">
        {animated && typeof value === 'number' ? (
          <AnimatedCounter value={value} suffix={unit} />
        ) : (
          <span className="data-value">{value}{unit}</span>
        )}
      </div>
      <div className="data-status">
        <Badge variant={status} size="sm">{status.toUpperCase()}</Badge>
      </div>
    </div>
  );
};

export default DataDisplay;
