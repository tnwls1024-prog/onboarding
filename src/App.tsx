/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Calendar, 
  Briefcase, 
  Copy, 
  Check, 
  Info, 
  ChevronRight,
  TrendingUp,
  AlertCircle,
  RefreshCw,
  TrendingDown,
  Minus,
  Activity,
  Heart
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Dot
} from 'recharts';
import { INITIAL_USER_INFO, INITIAL_MILESTONES, DIAGNOSIS_ARCHETYPES } from './constants';
import { Milestone, UserInfo, DiagnosisType } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [user, setUser] = useState<UserInfo>(INITIAL_USER_INFO);
  const [milestones, setMilestones] = useState<Milestone[]>(INITIAL_MILESTONES);
  const [copied, setCopied] = useState(false);

  // Diagnosis Logic
  const diagnosis = useMemo((): DiagnosisType => {
    const [p1, p2, p3] = milestones.map(m => m.score);
    
    // Stable check (max diff <= 1)
    const maxScore = Math.max(p1, p2, p3);
    const minScore = Math.min(p1, p2, p3);
    if (maxScore - minScore <= 1) return DIAGNOSIS_ARCHETYPES.STABLE;

    // Rising Growth
    if (p3 > p1 && p3 >= p2 && p2 >= p1) return DIAGNOSIS_ARCHETYPES.RISING;

    // Falling Warning
    if (p3 < p1 && p3 <= p2 && p2 <= p1) return DIAGNOSIS_ARCHETYPES.FALLING;

    // U-Shaped
    if (p2 < p1 && p2 < p3) return DIAGNOSIS_ARCHETYPES.U_SHAPED;

    // Inverted U
    if (p2 > p1 && p2 > p3) return DIAGNOSIS_ARCHETYPES.INVERTED_U;

    // Complex
    return DIAGNOSIS_ARCHETYPES.COMPLEX;
  }, [milestones]);

  const handleScoreChange = (id: number, score: number) => {
    setMilestones(prev => 
      prev.map(m => m.id === id ? { ...m, score } : m)
    );
  };

  const handleCommentChange = (id: number, comment: string) => {
    setMilestones(prev => 
      prev.map(m => m.id === id ? { ...m, comment } : m)
    );
  };

  const copyToClipboard = () => {
    const report = `
### 📋 [신규입사자 3개월차 온보딩 저니맵 진단 결과]
- **성명:** ${user.name || '(기입하지 않음)'} | **부서:** ${user.department || '(기입하지 않음)'} | **입사일:** ${user.hireDate}
- **구간별 만족도:** Day 1 (${milestones[0].score}/10) -> Month 1 (${milestones[1].score}/10) -> Month 3 (${milestones[2].score}/10)
- **상세 사유:**
  - Day 1: ${milestones[0].comment || '(기입하지 않음)'}
  - Month 1: ${milestones[1].comment || '(기입하지 않음)'}
  - Month 3: ${milestones[2].comment || '(기입하지 않음)'}
- **종합 트렌드 유형:** ${diagnosis.title}
- **HRD 진단 의견:** ${diagnosis.description}
    `.trim();

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const chartData = useMemo(() => milestones.map(m => ({
    name: m.label,
    score: m.score
  })), [milestones]);

  const IconMap: Record<string, React.ElementType> = {
    TrendingUp,
    AlertCircle,
    RefreshCw,
    TrendingDown,
    Minus,
    Activity
  };

  const DiagnosisIcon = IconMap[diagnosis.icon] || Info;

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-black selection:text-white flex flex-col">
      {/* Header Section */}
      <header className="h-24 border-b border-black flex items-end justify-between px-8 pb-4 bg-[#FDFCFB] shrink-0">
        <div className="flex items-baseline gap-4">
          <h1 className="text-4xl font-serif italic font-light tracking-tight pb-1">
            Onboarding Journey <span className="font-sans not-italic font-black uppercase text-[10px] tracking-widest border border-black px-2 py-0.5 ml-2 align-bottom">Diagnostic Tool</span>
          </h1>
        </div>
        <div className="text-right pb-1">
          <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Employee Self-Reflection v1.0</p>
          <p className="text-[9px] font-mono opacity-50 uppercase tracking-tighter">REF_90_DAY_CHECK</p>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Meta & Inputs */}
        <section className="w-[450px] border-r border-black p-8 flex flex-col gap-8 overflow-y-auto bg-white/30">
          
          {/* User Meta */}
          <div className="space-y-6">
            <h2 className="text-[11px] font-black uppercase tracking-[0.3em] border-b border-black pb-2 opacity-80">Employee Record</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="border-b border-black/40 pb-1 focus-within:border-black transition-colors">
                <label className="block text-[10px] uppercase font-bold tracking-tighter opacity-50">성명</label>
                <input 
                  type="text" 
                  value={user.name} 
                  onChange={e => setUser(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Employee Name"
                  className="w-full bg-transparent outline-none text-sm font-medium py-1 placeholder:opacity-20"
                />
              </div>
              <div className="border-b border-black/40 pb-1 focus-within:border-black transition-colors">
                <label className="block text-[10px] uppercase font-bold tracking-tighter opacity-50">부서</label>
                <input 
                  type="text" 
                  value={user.department} 
                  onChange={e => setUser(prev => ({ ...prev, department: e.target.value }))}
                  placeholder="Department"
                  className="w-full bg-transparent outline-none text-sm font-medium py-1 placeholder:opacity-20"
                />
              </div>
            </div>
            <div className="border-b border-black/40 pb-1 w-full focus-within:border-black transition-colors">
              <label className="block text-[10px] uppercase font-bold tracking-tighter opacity-50">입사일</label>
              <input 
                type="date" 
                value={user.hireDate} 
                onChange={e => setUser(prev => ({ ...prev, hireDate: e.target.value }))}
                className="w-full bg-transparent outline-none text-sm font-medium py-1 appearance-none"
              />
            </div>
          </div>

          {/* Milestone Inputs */}
          <div className="flex-1 flex flex-col gap-10 pt-4">
            <h2 className="text-[11px] font-black uppercase tracking-[0.3em] border-b border-black pb-2 opacity-80">Timeline Nodes</h2>
            {milestones.map((ms, index) => (
              <div key={ms.id} className="relative group">
                <span className="absolute -left-6 top-0 text-5xl font-serif italic font-bold opacity-[0.03] group-hover:opacity-[0.08] transition-opacity select-none pointer-events-none">
                  0{index + 1}
                </span>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="text-[11px] font-black uppercase tracking-widest">{ms.label}: {ms.focus.split(' (')[0]}</h3>
                  <span className="text-[10px] font-mono font-bold opacity-40">VAL_SCORE: {ms.score}/10</span>
                </div>
                <div className="relative group/slider">
                  <input 
                    type="range" 
                    min="1"
                    max="10"
                    step="1"
                    value={ms.score} 
                    onChange={e => handleScoreChange(ms.id, parseInt(e.target.value))}
                    className="w-full h-1 bg-black/10 rounded-full appearance-none cursor-pointer accent-black mb-4" 
                  />
                </div>
                <textarea 
                  value={ms.comment}
                  onChange={e => handleCommentChange(ms.id, e.target.value)}
                  className="w-full bg-black/[0.03] p-4 text-xs font-medium border-l-2 border-black outline-none h-24 resize-none transition-all focus:bg-black/[0.05] placeholder:italic" 
                  placeholder={ms.placeholder}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Right Side: Visualization & Diagnosis */}
        <section className="flex-1 p-12 flex flex-col overflow-y-auto">
          <div className="flex-1 relative mb-12 border border-black p-8 rounded-3xl bg-white shadow-[20px_20px_0_0_rgba(0,0,0,0.03)] min-h-[400px]">
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-4">
                <h2 className="text-xs font-black uppercase tracking-[0.25em]">Journey Trajectory</h2>
                <div className="h-px w-24 bg-black/10"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-black animate-pulse"></div>
                <span className="text-[10px] uppercase font-black tracking-widest opacity-40">Live Analysis</span>
              </div>
            </div>
            
            <div className="h-[calc(100%-4rem)] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#000', fontSize: 10, fontWeight: 900, textAnchor: 'middle' }}
                    dy={20}
                  />
                  <YAxis 
                    domain={[0, 10]} 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'rgba(0,0,0,0.2)', fontSize: 10, fontWeight: 'bold' }}
                    dx={-10}
                  />
                  <Tooltip 
                    cursor={{ stroke: '#000', strokeWidth: 1, strokeDasharray: '4 4' }}
                    contentStyle={{ 
                      borderRadius: '0', 
                      border: '1px solid black', 
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      backdropBlur: 'sm',
                      boxShadow: '8px 8px 0 rgba(0,0,0,1)',
                      padding: '12px'
                    }}
                    itemStyle={{ fontWeight: 'black', color: '#000', textTransform: 'uppercase', fontSize: '10px' }}
                    labelStyle={{ fontWeight: 'serif', fontStyle: 'italic', marginBottom: '4px', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '4px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#000" 
                    strokeWidth={1.5} 
                    dot={{ r: 5, fill: '#fff', stroke: '#000', strokeWidth: 2 }}
                    activeDot={{ r: 7, fill: '#000', strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Diagnosis & Actions Header */}
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-xs font-black uppercase tracking-[0.25em]">Diagnostic Intelligence</h2>
            <div className="h-px flex-1 bg-black/10"></div>
          </div>

          {/* Diagnosis Card Area */}
          <div className="flex h-56 gap-8">
            <AnimatePresence mode="wait">
              <motion.div 
                key={diagnosis.type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex-1 border border-black p-8 bg-[#1A1A1A] text-white rounded-tr-[80px] shadow-[15px_15px_0_0_rgba(0,0,0,0.1)] flex flex-col justify-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white bg-white/10 backdrop-blur-md">
                    <DiagnosisIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Analysis Pipeline Result</p>
                    <h3 className="text-xl font-serif italic font-bold">{diagnosis.title}</h3>
                  </div>
                </div>
                <p className="text-xs leading-relaxed opacity-70 italic font-serif relative z-10 max-w-lg">
                  "{diagnosis.description}"
                </p>
              </motion.div>
            </AnimatePresence>
            
            <div className="w-64 flex flex-col gap-3">
              <button 
                onClick={copyToClipboard}
                className={cn(
                  "flex-1 border border-black bg-white group relative overflow-hidden transition-all duration-500",
                  "uppercase text-[10px] font-black tracking-widest flex items-center justify-center gap-3",
                  copied ? "bg-black text-white" : "hover:bg-black hover:text-white"
                )}
              >
                <div className={cn(
                  "absolute inset-0 bg-black transition-transform duration-500 origin-left",
                  copied ? "scale-x-100" : "scale-x-0"
                )} />
                <span className="relative z-10 flex items-center gap-3">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Synthesized!" : "Export Report"}
                  {!copied && <span className="text-lg group-hover:translate-x-2 transition-transform">→</span>}
                </span>
              </button>
              
              <button 
                onClick={() => window.print()}
                className="h-14 border border-black uppercase text-[10px] font-black tracking-widest bg-white hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
              >
                Journal Archival
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Decorative */}
      <footer className="h-10 bg-black text-white px-8 flex items-center justify-between text-[9px] uppercase font-black tracking-widest shrink-0">
        <div className="flex items-center gap-6">
          <span className="opacity-40">HRD Intelligence Unit</span>
          <div className="w-px h-3 bg-white/20"></div>
          <span>Confidential Employee Document © 2026</span>
        </div>
        <div className="flex gap-8">
          <div className="flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
            <span className="opacity-60">Status: Online</span>
          </div>
          <div className="flex gap-2 items-center">
            <span className="opacity-40">Node:</span>
            <span>0x90_JOURNEY_DMN</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
