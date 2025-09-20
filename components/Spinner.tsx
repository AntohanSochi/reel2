
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="relative w-24 h-24">
      <div className="absolute inset-0 rounded-full border-4 border-[var(--surface)]"></div>
      <div 
        className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--a1)] border-r-[var(--a1)] animate-spin"
        style={{
          borderTopColor: 'var(--a1)',
          borderRightColor: 'var(--a3)',
          animation: 'spin 1.2s linear infinite',
        }}
      ></div>
    </div>
  );
};

export default Spinner;
