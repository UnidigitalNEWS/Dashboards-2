
import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon }) => {
  return (
    <div className="bg-dark-card border border-dark-border rounded-xl shadow-lg p-5 transition-all duration-300 hover:border-blue-500 hover:scale-105">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-dark-text-secondary">{title}</p>
          <p className="text-3xl font-bold text-dark-text-primary mt-1">{value}</p>
          <p className="text-xs text-dark-text-secondary mt-2">{change}</p>
        </div>
        <div className="bg-slate-700/50 p-3 rounded-full">
          {icon}
        </div>
      </div>
    </div>
  );
};
