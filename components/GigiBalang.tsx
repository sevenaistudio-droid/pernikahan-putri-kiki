
import React from 'react';

interface GigiBalangProps {
  className?: string;
  position?: 'top' | 'bottom';
}

const GigiBalang: React.FC<GigiBalangProps> = ({ className = '', position = 'top' }) => {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div className={`flex flex-nowrap ${position === 'bottom' ? 'rotate-180' : ''}`}>
        {[...Array(20)].map((_, i) => (
          <svg key={i} width="40" height="20" viewBox="0 0 40 20" className="flex-shrink-0">
             <path d="M0 0 L20 20 L40 0" fill="#d4af37" stroke="none" />
             <rect width="40" height="4" x="0" y="0" fill="#d4af37" />
          </svg>
        ))}
      </div>
    </div>
  );
};

export default GigiBalang;
