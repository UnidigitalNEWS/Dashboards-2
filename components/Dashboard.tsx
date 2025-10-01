
import React from 'react';
import { StatCard } from './StatCard';
import { RoiChart } from './RoiChart';
import { ProductivityChart } from './ProductivityChart';
import { AutomationPieChart } from './AutomationPieChart';

const TrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.28m5.94 2.28L16.06 21m-4.06-7.44-5.94-2.28m5.94 2.28L21 16.06m-4.06-7.44-5.94 2.28m5.94-2.28L16.06 2.25" /></svg>
);
const ZapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" /></svg>
);
const CogIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m18 0h-1.5m-15 0H3m18 0h-1.5m-15 0H3m18 0h-1.5M12 4.5v-1.5m0 15v1.5m-4.508-11.41-1.06-1.06M20.018 20.02l-1.06-1.06M4.99 20.02l1.06-1.06M19.01 4.99l-1.06 1.06M12 12a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm0 0v2.25m0 0v2.25m0 0v-2.25m0 0H9.75m2.25 0H14.25" /></svg>
);
const CurrencyEuroIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 1 0 0 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="ROI" value="3.1x" change="+15% vs. VQ" icon={<TrendingUpIcon className="w-8 h-8 text-green-400"/>} />
        <StatCard title="Produktivitätssteigerung" value="+35%" change="Gesamtdurchschnitt" icon={<ZapIcon className="w-8 h-8 text-yellow-400"/>} />
        <StatCard title="Automatisierungsrate" value="45%" change="+5% vs. VM" icon={<CogIcon className="w-8 h-8 text-cyan-400"/>} />
        <StatCard title="Kosteneinsparung (p.a.)" value="€2.1M" change="Prognostiziert" icon={<CurrencyEuroIcon className="w-8 h-8 text-indigo-400"/>} />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3 bg-dark-card border border-dark-border rounded-xl shadow-lg p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Return on Investment (ROI) Entwicklung</h3>
          <RoiChart />
        </div>
        <div className="xl:col-span-2 bg-dark-card border border-dark-border rounded-xl shadow-lg p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Automatisierungsrate</h3>
          <AutomationPieChart />
        </div>
      </div>
      <div className="bg-dark-card border border-dark-border rounded-xl shadow-lg p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Produktivitätssteigerung nach Abteilung</h3>
          <ProductivityChart />
      </div>
    </div>
  );
};
