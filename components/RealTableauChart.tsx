
import React, { useRef, useState } from 'react';

// Fix: Declaration for the custom Tableau web component to avoid TS errors
// Using declare module 'react' ensures we are augmenting React's JSX namespace 
// without shadowing standard HTML elements like 'div' and 'span'.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'tableau-viz': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        height?: string;
        width?: string;
        toolbar?: string;
        'hide-tabs'?: boolean;
      };
    }
  }
}

export const RealTableauChart: React.FC = () => {
  const vizRef = useRef<any>(null);
  const [isCritical, setIsCritical] = useState(false);

  const triggerRupture = async () => {
    const viz = vizRef.current;
    if (!viz) return;

    try {
      // Accessing the Tableau workbook via the Web Component API
      await viz.workbook.changeParameterValueAsync("Patient Condition", "Critical");
      setIsCritical(true);
      alert("⚠️ CRITICAL ALERT: Hemodynamic failure simulated in Master Stream. Immediate intervention required!");
    } catch (error) {
      console.error("Tableau Error:", error);
      alert("Tableau connection error. Verify if parameter 'Patient Condition' exists in the viz.");
    }
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-8 shadow-2xl mt-6">
      <div className="flex justify-between items-center mb-6">
        <div className="title-group">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-blue-500">Live Tableau Master Stream</h3>
          <span className="text-[10px] text-zinc-500 font-bold uppercase mt-1 block">Cross-Platform Hemodynamic Synthesis</span>
        </div>
        
        <button 
          onClick={triggerRupture}
          className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-500 border-2 ${
            isCritical 
            ? 'bg-red-600 text-white border-red-500 animate-pulse' 
            : 'bg-red-950/30 text-red-500 border-red-900/50 hover:bg-red-600 hover:text-white'
          }`}
        >
          {isCritical ? '⚠️ Critical State Active' : '⚠ Simulate Vessel Rupture'}
        </button>
      </div>

      <div className="rounded-[2rem] overflow-hidden border border-zinc-800/50 bg-black">
        <tableau-viz 
          ref={vizRef}
          src="https://public.tableau.com/views/Chart_17682311829280/Sheet1"
          height="500px"
          width="100%"
          toolbar="hidden"
          hide-tabs
        />
      </div>
      
      <div className="mt-4 flex justify-center">
        <div className="px-4 py-1 bg-zinc-900 rounded-full text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
          Integrated via Tableau Embedding API v3.x
        </div>
      </div>
    </div>
  );
};
