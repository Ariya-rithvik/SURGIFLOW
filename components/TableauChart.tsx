
import React from 'react';
import { 
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend, ReferenceLine, 
  Scatter, Cell
} from 'recharts';
import { VitalHistoryPoint } from '../types';

interface TableauChartProps {
  data: VitalHistoryPoint[];
}

export const TableauChart: React.FC<TableauChartProps> = ({ data }) => {
  // Calculate Shock Index (HR / SysBP) for advanced analytics
  const analyticsData = data.map(d => ({
    ...d,
    shockIndex: d.hr / d.bp_sys,
    volatility: Math.abs(d.hr - (data[data.indexOf(d)-1]?.hr || d.hr))
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full h-full min-h-[500px]">
      {/* Primary Trend Chart (66% Width) */}
      <div className="md:col-span-2 bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Intraoperative Master Stream</h3>
            <p className="text-[11px] text-blue-400 font-mono mt-1 italic">Correlation: Hemodynamic Stability vs. Surgical Pace</p>
          </div>
          <div className="flex gap-4 text-[9px] font-black uppercase tracking-widest text-zinc-400">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-emerald-500"></span> HR</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-red-500"></span> BP</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-blue-500"></span> SPO2</span>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height="80%">
          <ComposedChart data={analyticsData}>
            <defs>
              <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="#3f3f46" 
              fontSize={9} 
              tickLine={false} 
              axisLine={false}
              minTickGap={30}
            />
            <YAxis 
              yAxisId="left"
              stroke="#3f3f46" 
              fontSize={9} 
              tickLine={false} 
              axisLine={false}
              domain={[40, 180]}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="#3f3f46" 
              fontSize={9} 
              tickLine={false} 
              axisLine={false}
              domain={[80, 100]}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px', fontSize: '10px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }}
            />
            <Area 
              yAxisId="left"
              type="monotone" 
              dataKey="hr" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorHr)" 
              strokeWidth={3}
              isAnimationActive={false}
            />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="bp_sys" 
              stroke="#ef4444" 
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="spo2" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
            />
            <ReferenceLine y={100} yAxisId="left" stroke="#ef4444" strokeDasharray="3 3" strokeOpacity={0.5} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Analytics Sidebar (33% Width) */}
      <div className="space-y-4">
        {/* Shock Index Gauge */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 h-1/2 flex flex-col">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-4">Shock Index Score</h4>
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* Fix: use standard array indexing instead of .at() */}
            <div className="text-4xl font-black text-white mono">
              {analyticsData.length > 0 ? (analyticsData[analyticsData.length - 1].shockIndex).toFixed(2) : '0.00'}
            </div>
            {/* Fix: use standard array indexing instead of .at() */}
            <div className={`mt-2 px-3 py-1 rounded-full text-[9px] font-black uppercase ${ (analyticsData.length > 0 && analyticsData[analyticsData.length - 1].shockIndex > 0.9) ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
              {(analyticsData.length > 0 && analyticsData[analyticsData.length - 1].shockIndex > 0.9) ? 'Critically Elevated' : 'Hemodynamic Target'}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-800 text-[9px] text-zinc-600 font-bold uppercase text-center">
            Target Range: 0.5 - 0.7
          </div>
        </div>

        {/* Volatility Scatter */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 h-1/2 overflow-hidden">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-4">Surgical Volatility</h4>
          <ResponsiveContainer width="100%" height="80%">
            <ComposedChart data={analyticsData.slice(-10)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[0, 10]} />
              <Scatter name="Volatility" dataKey="volatility" fill="#3b82f6">
                {analyticsData.slice(-10).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.volatility > 5 ? '#ef4444' : '#10b981'} />
                ))}
              </Scatter>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
