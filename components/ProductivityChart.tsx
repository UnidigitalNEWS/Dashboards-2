
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PRODUCTIVITY_DATA } from '../constants';

export const ProductivityChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={PRODUCTIVITY_DATA}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="department" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip 
             contentStyle={{ 
              backgroundColor: '#1e293b', 
              borderColor: '#334155',
              color: '#f1f5f9'
            }} 
          />
          <Legend wrapperStyle={{ color: '#f1f5f9' }} />
          <Bar dataKey="before" name="Vor KI" fill="#475569" />
          <Bar dataKey="after" name="Nach KI" fill="#8b5cf6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
