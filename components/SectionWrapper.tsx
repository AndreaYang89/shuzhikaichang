
import React from 'react';

interface SectionWrapperProps {
  children: React.ReactNode;
  isActive: boolean;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, isActive }) => {
  return (
    <div className={`h-full w-full flex items-center justify-center p-6 md:p-12 transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95 pointer-events-none'}`}>
      <div className="max-w-6xl w-full h-full flex flex-col justify-center items-center relative z-10">
        {children}
      </div>
    </div>
  );
};

export default SectionWrapper;
