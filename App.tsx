
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { VitalCard } from './components/VitalCard';
import { TableauChart } from './components/TableauChart';
import { RealTableauChart } from './components/RealTableauChart';
import { Vitals, PatientInfo, Recommendation, VitalHistoryPoint, SurgeryType } from './types';
import { analyzeSurgicalState } from './services/gemini';

const SURGERY_CONFIGS: Record<SurgeryType, { vitals: Vitals, vision: string, context: string }> = {
  CARDIAC_TRANSPLANT: {
    vitals: { heartRate: 138, bloodPressure: "65/35", spO2: 86, temp: 34.8, notes: "Massive blood loss detected." },
    vision: "Major vessel rupture. Sucker is struggling to keep up.",
    context: "Male, 54yo. Hemorrhagic shock."
  },
  CRANIOTOMY: {
    vitals: { heartRate: 48, bloodPressure: "190/115", spO2: 94, temp: 36.5, notes: "Brain swelling." },
    vision: "Brain tissue herniating. Increased ICP.",
    context: "Female, 32yo. Cushing's Triad."
  },
  ABDOMINAL_TRAUMA: {
    vitals: { heartRate: 115, bloodPressure: "95/55", spO2: 96, temp: 36.2, notes: "Splenic rupture." },
    vision: "Grade 5 splenic laceration.",
    context: "Male, 21yo. Trauma."
  }
};

export default function App() {
  const [selectedSurgery, setSelectedSurgery] = useState<SurgeryType>('CARDIAC_TRANSPLANT');
  const [vitals, setVitals] = useState<Vitals>(SURGERY_CONFIGS.CARDIAC_TRANSPLANT.vitals);
  const [surgeonInput, setSurgeonInput] = useState("");
  const [recommendation, setRecommendation] = useState<(Recommendation & { isPlanSafe: boolean, voiceLine: string }) | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [history, setHistory] = useState<VitalHistoryPoint[]>([]);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Initialize Camera for "The WoW Factor"
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  const speakResponse = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 0.8;
    utterance.onstart = () => setIsVoiceActive(true);
    utterance.onend = () => setIsVoiceActive(false);
    window.speechSynthesis.speak(utterance);
  };

  const runAnalysis = useCallback(async (currentVitals: Vitals, input: string) => {
    setIsAnalyzing(true);
    const config = SURGERY_CONFIGS[selectedSurgery];
    const result = await analyzeSurgicalState(currentVitals, selectedSurgery, config.vision, input);
    setRecommendation(result);
    setIsAnalyzing(false);
    
    if (result.status === 'CRITICAL ALERT' || !result.isPlanSafe) {
      speakResponse(result.voiceLine);
    }
  }, [selectedSurgery]);

  useEffect(() => {
    runAnalysis(vitals, surgeonInput);
  }, [selectedSurgery]);

  useEffect(() => {
    const interval = setInterval(() => {
      const sys = parseInt(vitals.bloodPressure.split('/')[0]);
      const newPoint: VitalHistoryPoint = {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        hr: vitals.heartRate + (Math.random() * 4 - 2),
        spo2: Math.min(100, vitals.spO2 + (Math.random() * 1 - 0.5)),
        bp_sys: sys + (Math.random() * 4 - 2),
        temp: vitals.temp + (Math.random() * 0.2 - 0.1)
      };
      setHistory(prev => [...prev.slice(-24), newPoint]);
    }, 1500);
    return () => clearInterval(interval);
  }, [vitals]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (surgeonInput.trim()) {
      runAnalysis(vitals, surgeonInput);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-zinc-300 p-4 lg:p-6 font-sans flex flex-col overflow-x-hidden">
      {/* High-Impact Header */}
      <header className="bg-zinc-900/30 border border-zinc-800 p-6 rounded-[3rem] mb-6 flex items-center justify-between backdrop-blur-3xl shadow-2xl relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 px-8 py-1 bg-blue-600 rounded-b-3xl text-[9px] font-black uppercase tracking-[0.5em] text-white">
          Aegis Protocol Active
        </div>
        <div className="flex items-center gap-8">
          <div className="relative">
            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-700 ${isVoiceActive ? 'bg-blue-600 scale-105 shadow-[0_0_50px_rgba(37,99,235,0.4)]' : 'bg-zinc-800'}`}>
              {isVoiceActive ? (
                <div className="flex gap-1.5 items-center">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s`, height: `${10 + Math.random() * 30}px` }}></div>
                  ))}
                </div>
              ) : (
                <svg className="w-10 h-10 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
              )}
            </div>
            {recommendation?.status === 'CRITICAL ALERT' && (
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-red-600 rounded-full animate-ping"></div>
            )}
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-white flex items-center gap-4">
              SURGIFLOW <span className="text-blue-500">AEGIS</span>
            </h1>
            <div className="flex gap-6 items-center mt-2">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></span>
                Biometric Sync: Live
              </span>
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]"></span>
                ML Confidence: 99.2%
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          {!cameraActive && (
            <button onClick={startCamera} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
              Initialize FOV
            </button>
          )}
          <div className="bg-zinc-950/50 p-1.5 rounded-2xl border border-zinc-800">
            <select 
              value={selectedSurgery}
              onChange={(e) => {
                const val = e.target.value as SurgeryType;
                setSelectedSurgery(val);
                setVitals(SURGERY_CONFIGS[val].vitals);
              }}
              className="bg-transparent border-none text-[10px] font-black uppercase tracking-widest px-6 py-2 outline-none cursor-pointer text-blue-400"
            >
              <option value="CARDIAC_TRANSPLANT">Cardiac Transplant</option>
              <option value="CRANIOTOMY">Craniotomy</option>
              <option value="ABDOMINAL_TRAUMA">Trauma Resuscitation</option>
            </select>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-6 min-h-0">
        {/* Left Bar: Vision & Input */}
        <div className="xl:col-span-3 flex flex-col gap-6">
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-[3rem] overflow-hidden flex-1 flex flex-col shadow-2xl min-h-[300px]">
            <div className="p-4 bg-zinc-950/50 border-b border-zinc-800 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Live FOV Analysis</span>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div>
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse delay-75"></div>
              </div>
            </div>
            <div className="flex-1 bg-black relative overflow-hidden flex items-center justify-center">
              <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale brightness-125 contrast-125" />
              {!cameraActive && (
                <div className="relative z-10 text-center p-8 opacity-20">
                  <svg className="w-20 h-20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em]">Vision System Offline</p>
                </div>
              )}
              <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between border-[20px] border-transparent">
                 <div className="flex justify-between">
                    <div className="w-8 h-8 border-t-2 border-l-2 border-blue-500"></div>
                    <div className="w-8 h-8 border-t-2 border-r-2 border-blue-500"></div>
                 </div>
                 <div className="flex flex-col items-center">
                    <div className="w-full h-px bg-blue-500/20 mb-2 animate-pulse"></div>
                    <p className="text-[8px] font-mono text-blue-500 uppercase tracking-widest bg-black/40 px-2">Scanning anatomical markers...</p>
                 </div>
                 <div className="flex justify-between">
                    <div className="w-8 h-8 border-b-2 border-l-2 border-blue-500"></div>
                    <div className="w-8 h-8 border-b-2 border-r-2 border-blue-500"></div>
                 </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800 rounded-[3rem] p-8 shadow-2xl">
             <h3 className="text-[10px] font-black uppercase text-zinc-500 mb-6 tracking-widest">Doctor Voice Command</h3>
             <form onSubmit={handleCommand} className="space-y-4">
               <div className="relative">
                 <textarea 
                  value={surgeonInput}
                  onChange={(e) => setSurgeonInput(e.target.value)}
                  placeholder="Declare planned action..."
                  className="w-full h-32 bg-zinc-950 border-2 border-zinc-800 rounded-[2rem] p-6 text-sm font-bold focus:border-blue-500/50 outline-none transition-all resize-none shadow-inner"
                 />
                 <div className="absolute bottom-6 right-6 flex gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                    <span className="text-[9px] font-black text-zinc-600">LISTENING</span>
                 </div>
               </div>
               <button type="submit" className="w-full py-4 bg-zinc-100 hover:bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                 Commit Action to Aegis
               </button>
             </form>
          </div>
        </div>

        {/* Center: The Dashboard Suite */}
        <div className="xl:col-span-6 flex flex-col gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <VitalCard label="Heart Rate" value={history.length > 0 ? history[history.length - 1].hr.toFixed(0) : 120} unit="BPM" status={vitals.heartRate > 110 ? 'critical' : 'normal'} />
            <VitalCard label="Sys/Dia" value={vitals.bloodPressure} unit="mmHg" status={parseInt(vitals.bloodPressure) < 90 ? 'critical' : 'normal'} />
            <VitalCard label="O2 Sat" value={history.length > 0 ? history[history.length - 1].spo2.toFixed(1) : 92} unit="%" status={vitals.spO2 < 92 ? 'critical' : 'normal'} />
            <VitalCard label="Surgeon Stress" value={recommendation?.isPlanSafe ? "MODERATE" : "PEAK"} unit="LOAD" status={recommendation?.isPlanSafe ? 'normal' : 'warning'} />
          </div>

          <div className="bg-zinc-900/20 rounded-[3.5rem] p-2 border border-zinc-800/50 shadow-inner">
             <TableauChart data={history} />
          </div>

          {/* New Live Tableau Integration */}
          <RealTableauChart />

          <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-[3rem] p-10 backdrop-blur-3xl shadow-2xl mt-auto">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-zinc-800 flex items-center justify-center text-blue-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                </div>
                <h3 className="text-sm font-black uppercase text-zinc-300 tracking-[0.2em]">Academic Clinical Intelligence</h3>
              </div>
              <p className="text-base font-semibold leading-relaxed text-zinc-400">
                {recommendation?.rationale || "Synchronizing with intraoperative stream. Case study generation will begin shortly..."}
              </p>
          </div>
        </div>

        {/* Right: Decision Engine */}
        <div className="xl:col-span-3 flex flex-col gap-6">
          <div className={`flex-1 bg-zinc-900/30 border rounded-[4rem] flex flex-col overflow-hidden transition-all duration-1000 shadow-2xl ${recommendation?.isPlanSafe === false ? 'border-red-500 shadow-red-900/10' : 'border-zinc-800'}`}>
            <div className="p-10 border-b border-zinc-800/50 bg-zinc-950/40">
               <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-black tracking-tighter text-white uppercase">Surgical Brain</h2>
                  <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg ${recommendation?.isPlanSafe ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                    {recommendation?.isPlanSafe ? 'Verified Safe' : 'Intervention Req.'}
                  </div>
               </div>

               {recommendation && (
                 <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-zinc-800 relative group overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
                    <p className="text-[10px] font-black uppercase text-zinc-600 mb-3 tracking-widest">AI Vocalization</p>
                    <p className="text-lg font-black text-white leading-tight tracking-tight">
                      "{recommendation.voiceLine}"
                    </p>
                 </div>
               )}
            </div>

            <div className="p-10 flex-1 overflow-y-auto space-y-10">
               {recommendation ? (
                 <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <div className="space-y-6">
                      <p className="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Protocol Directives</p>
                      <div className="space-y-4">
                        {recommendation.actions.map((act, i) => (
                          <div key={i} className={`p-6 rounded-[2rem] border transition-all duration-500 ${!recommendation.isPlanSafe && i === 0 ? 'bg-red-500/20 border-red-500 shadow-xl' : 'bg-zinc-950/50 border-zinc-800'}`}>
                             <div className="flex gap-6">
                               <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${!recommendation.isPlanSafe && i === 0 ? 'bg-red-600 text-white' : 'bg-zinc-800 text-zinc-500'}`}>{i+1}</span>
                               <span className="text-sm font-black leading-tight text-white">{act}</span>
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-zinc-950 p-8 rounded-[3rem] border border-zinc-800 shadow-2xl">
                       <div className="flex justify-between items-center mb-6">
                          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Case Success Rate</span>
                          <span className="text-emerald-500 font-black mono text-xl">{recommendation.successRate}</span>
                       </div>
                       <div className="h-3 w-full bg-zinc-900 rounded-full overflow-hidden shadow-inner">
                          <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-1500" style={{ width: recommendation.successRate }}></div>
                       </div>
                    </div>
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center p-12 opacity-30">
                    <div className="w-16 h-16 border-4 border-zinc-700 rounded-full border-t-blue-500 animate-spin mb-8"></div>
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Telemetry Syncing</p>
                 </div>
               )}
            </div>

            <div className="p-10 bg-zinc-950/40 border-t border-zinc-800/50 rounded-b-[4rem]">
               <button 
                 onClick={() => recommendation && speakResponse(recommendation.voiceLine)}
                 className="w-full flex items-center justify-center gap-4 py-5 bg-zinc-900/80 hover:bg-zinc-800 text-white rounded-3xl text-[11px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 shadow-xl"
               >
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                 Audio Repeat
               </button>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="mt-8 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.5em] text-zinc-700 px-10">
        <div className="flex gap-12 items-center">
          <span>Aegis Node: 77.2</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Network Stable</span>
        </div>
        <div>
          Hackathon Edition v5.3 • Multi-Engine Intelligence Feed
        </div>
      </footer>
    </div>
  );
}
