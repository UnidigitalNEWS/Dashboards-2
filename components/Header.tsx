
import React from 'react';

const BrainCircuitIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 5a3 3 0 1 0-5.993.134" />
    <path d="M12 5a3 3 0 1 0 5.993.134" />
    <path d="M12 5a3 3 0 1 0-2.332 5.25" />
    <path d="M12 5a3 3 0 1 0 2.332 5.25" />
    <path d="M12 19a3 3 0 1 0-5.993-.134" />
    <path d="M12 19a3 3 0 1 0 5.993-.134" />
    <path d="M12 19a3 3 0 1 0-2.332-5.25" />
    <path d="M12 19a3 3 0 1 0 2.332-5.25" />
    <path d="M18.668 9.25a3 3 0 1 0-2.332-5.25" />
    <path d="M5.332 9.25a3 3 0 1 0 2.332-5.25" />
    <path d="M18.668 14.75a3 3 0 1 0-2.332 5.25" />
    <path d="M5.332 14.75a3 3 0 1 0 2.332 5.25" />
    <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-dark-card/50 backdrop-blur-sm border-b border-dark-border sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <BrainCircuitIcon className="h-8 w-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-dark-text-primary tracking-tight">
              KI-Effizienz Dashboard
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
