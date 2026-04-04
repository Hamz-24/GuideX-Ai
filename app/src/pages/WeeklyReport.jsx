import { TrendingUp, Clock, Target, AlertTriangle } from 'lucide-react';
import Card from '../components/Card';

const WeeklyReport = () => {
  return (
    <div className="space-y-12 pb-16 max-w-5xl mx-auto">
      <div className="mb-6 border-b-4 border-border pb-6">
        <h1 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter text-text mb-2">Insights</h1>
        <div className="bg-text text-background font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1">
           DATA OVERVIEW: WEEK 13
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex flex-col text-center bg-[#F4F4F0] !border-4 hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-2">
             <div className="w-12 h-12 border-4 border-border bg-accent text-white flex items-center justify-center shadow-brutal mx-auto mb-4">
                <Clock size={24} strokeWidth={3} />
             </div>
          </div>
          <h3 className="text-6xl font-display font-bold text-text tracking-tighter">14.5<span className="text-3xl text-textMuted">H</span></h3>
          <p className="text-sm font-mono font-bold text-text uppercase tracking-widest mt-2 border-t-2 border-border/20 pt-2">Processing Time</p>
          <div className="mt-4 text-xs font-bold font-mono text-card bg-text px-3 py-1 border-2 border-border shadow-brutal flex justify-center items-center gap-2 uppercase tracking-wide inline-flex self-center">
            <TrendingUp size={14} strokeWidth={3} /> +2.5H VS. LAST CYCLE
          </div>
        </Card>
        
        <Card className="flex flex-col text-center bg-[#F4F4F0] !border-4 hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-2">
             <div className="w-12 h-12 border-4 border-border bg-primary text-white flex items-center justify-center shadow-brutal mx-auto mb-4">
                <Target size={24} strokeWidth={3} />
             </div>
          </div>
          <h3 className="text-6xl font-display font-bold text-text tracking-tighter">12</h3>
          <p className="text-sm font-mono font-bold text-text uppercase tracking-widest mt-2 border-t-2 border-border/20 pt-2">Objectives Met</p>
          <div className="mt-4 text-xs font-bold font-mono text-card bg-text px-3 py-1 border-2 border-border shadow-brutal flex justify-center items-center gap-2 uppercase tracking-wide inline-flex self-center">
            <TrendingUp size={14} strokeWidth={3} /> +4 VS. LAST CYCLE
          </div>
        </Card>
        
        <Card className="flex flex-col text-center bg-text !border-4 text-white hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-2">
             <div className="w-12 h-12 border-4 border-card bg-background text-text flex items-center justify-center shadow-[4px_4px_0px_#FFF] mx-auto mb-4">
                <AlertTriangle size={24} strokeWidth={3} />
             </div>
          </div>
          <h3 className="text-6xl font-display font-bold text-[#F4F4F0] tracking-tighter">1</h3>
          <p className="text-sm font-mono font-bold text-textMuted uppercase tracking-widest mt-2 border-t-2 border-card/20 pt-2">Anomalies</p>
          <div className="mt-4 text-xs font-bold font-mono text-text bg-card px-3 py-1 border-2 border-card shadow-[4px_4px_0px_#FFF] flex justify-center items-center gap-2 uppercase tracking-wide inline-flex self-center">
            MISSED DAILY LOG
          </div>
        </Card>
      </div>

      <Card title="Analysis & Focus Areas">
        <div className="space-y-6 pt-2">
          <div className="p-6 bg-card border-l-8 border-accent border-y-2 border-r-2 border-t-border border-r-border border-b-border shadow-brutal">
            <h4 className="text-xl font-display font-bold uppercase tracking-wider mb-2 text-text">Strengths Verified</h4>
            <p className="text-base font-sans font-medium text-text leading-relaxed">
              Operator has demonstrated excellent consistency in completing practical coding assignments, particularly in component structuring and functional architecture logic.
            </p>
          </div>
          <div className="p-6 bg-[#F4F4F0] border-l-8 border-primary border-y-2 border-r-2 border-t-border border-r-border border-b-border shadow-brutal">
            <h4 className="text-xl font-display font-bold uppercase tracking-wider mb-2 text-text">Corrective Action Required</h4>
            <p className="text-base font-sans font-medium text-text leading-relaxed">
              Theory intake logs are delayed. Recommendation: enforce 15-minute raw data ingestion block at initialization of daily sequence.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default WeeklyReport;
