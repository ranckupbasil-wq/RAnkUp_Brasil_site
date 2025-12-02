import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mês 1', views: 400 },
  { name: 'Mês 2', views: 800 },
  { name: 'Mês 3', views: 2400 },
  { name: 'Mês 4', views: 4500 },
  { name: 'Mês 5', views: 6800 },
  { name: 'Mês 6', views: 9000 },
];

export const PerformanceChart: React.FC = () => {
  return (
    <div className="w-full h-[300px] mt-8 bg-zinc-900/30 rounded-2xl p-4 border border-zinc-800">
        <h4 className="text-zinc-400 text-sm mb-4 font-medium pl-2">Projeção de Visualizações (Pós-Otimização)</h4>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="#555" tick={{fill: '#555', fontSize: 12}} tickLine={false} axisLine={false} />
          <YAxis stroke="#555" tick={{fill: '#555', fontSize: 12}} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/1000}k`} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}
            itemStyle={{ color: '#fff' }}
          />
          <Area type="monotone" dataKey="views" stroke="#fff" fillOpacity={1} fill="url(#colorViews)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};