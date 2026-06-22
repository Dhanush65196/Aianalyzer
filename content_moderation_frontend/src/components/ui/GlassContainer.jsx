import React from 'react';

const GlassContainer = ({ children, className = '' }) => {
  return (
    <div className={`glass-panel rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
};

export default GlassContainer;
