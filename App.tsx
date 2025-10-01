
import React from 'react';
import { Dashboard } from './components/Dashboard';
import { AiAssistant } from './components/AiAssistant';
import { Header } from './components/Header';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-bg font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            <Dashboard />
          </div>
          <div className="lg:col-span-1">
            <AiAssistant />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
