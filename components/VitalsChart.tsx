
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { VitalHistoryPoint } from '../types';

interface VitalsChartProps {
  data: VitalHistoryPoint[];
}

export const VitalsChart: React.FC<VitalsChartProps> = ({ data }) => {
  return (
    <div className="w-full h-64 bg-zinc-900/30 rounded-xl p-4 border border-zinc-800">
      <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">Waveform Monitor (Historical)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#52525b" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#52525b" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
            itemStyle={{ fontSize: '12px' }}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          <Line 
            type="monotone" 
            dataKey="hr" 
            stroke="#10b981" 
            name="Heart Rate" 
            dot={false} 
            strokeWidth={2}
          />
          <Line 
            type="monotone" 
            dataKey="spo2" 
            stroke="#0ea5e9" 
            name="SpO2" 
            dot={false} 
            strokeWidth={2}
          />
          <Line 
            type="monotone" 
            dataKey="bp_sys" 
            stroke="#ef4444" 
            name="Sys BP" 
            dot={false} 
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
