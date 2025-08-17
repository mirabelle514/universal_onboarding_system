import React from 'react';

const ProgressBar = ({ progress, color = 'blue', className = '' }) => {
  return (
    <div className={`w-full bg-gray-200 rounded-full h-3 ${className}`}>
      <div 
        className={`bg-${color}-500 h-3 rounded-full transition-all duration-300`}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ProgressBar;