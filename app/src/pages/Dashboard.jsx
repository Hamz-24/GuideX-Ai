import { Target, Lightbulb, Flame, Award, LayoutGrid } from 'lucide-react';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import TaskItem from '../components/TaskItem';

const Dashboard = () => {
  const tasks = [
    { id: 1, title: 'Analyze Grid Alignment', time: '10:00 AM', status: 'Done' },
    { id: 2, title: 'Review Structural Harmony', time: '1:00 PM', status: 'Done' },
    { id: 3, title: 'Implement Neo-Brutalism', time: '3:30 PM', status: 'Pending' },
    { id: 4, title: 'Sync with Guidance System', time: '8:00 PM', status: 'Pending' },
  ];

  return (
    <div className="space-y-10 pb-16">
      <div className="flex justify-between items-end border-b-4 border-border pb-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter text-text mb-2">Welcome Back.</h1>
          <div className="flex items-center gap-3">
             <div className="bg-primary w-4 h-4 shadow-brutal border-2 border-border animate-pulse"></div>
             <p className="text-text font-mono font-bold uppercase tracking-widest text-sm">System Status: Active</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="Momentum" className="bg-[#F4F4F0] !border-4 hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-5xl font-display font-bold text-text tracking-tighter">12</p>
              <p className="text-sm font-mono font-bold text-textMuted uppercase tracking-widest mt-1">Days Streak</p>
            </div>
            <div className="w-16 h-16 border-4 border-border bg-primary text-white flex items-center justify-center shadow-brutal">
              <Flame size={32} strokeWidth={2.5} />
            </div>
          </div>
        </Card>
        
        <Card title="Objective" className="bg-[#F4F4F0] !border-4 hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between">
            <div className="overflow-hidden">
              <p className="text-2xl font-display font-bold text-text truncate">REACT_</p>
              <p className="text-sm font-mono font-bold text-textMuted uppercase tracking-widest mt-1">Current Focus</p>
            </div>
            <div className="w-16 h-16 border-4 border-border bg-accent text-white flex items-center justify-center shadow-brutal">
              <Target size={32} strokeWidth={2.5} />
            </div>
          </div>
        </Card>
        
        <Card title="Progress" className="md:col-span-2 flex flex-col justify-center bg-[#F4F4F0] !border-4">
          <ProgressBar progress={68} label="Mastery Index" color="bg-primary" />
          <p className="text-xs text-textMuted mt-4 font-mono font-bold uppercase tracking-widest">14 HOURS UNTIL NEXT ADVANCEMENT TIER.</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card title="Today's Output">
            <div className="space-y-4">
              {tasks.map(task => (
                <TaskItem key={task.id} title={task.title} time={task.time} status={task.status} />
              ))}
            </div>
          </Card>
        </div>
        
        <div className="space-y-8">
          <Card title="Insight" dark>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 border-2 border-[#F4F4F0] bg-primary flex items-center justify-center text-white shadow-[4px_4px_0px_#F4F4F0] flex-shrink-0">
                <Lightbulb size={24} strokeWidth={2.5} />
              </div>
              <p className="text-[15px] font-medium leading-relaxed font-mono text-[#F4F4F0]">
                Telemetry indicates rapid absorption of UI architecture constants. Recommendation: Proceed to routing logic. Do you wish to override current roadmap?
              </p>
            </div>
            <button className="bg-primary text-white border-2 border-[#F4F4F0] px-6 py-3 font-bold uppercase tracking-wider transition-all duration-75 shadow-[4px_4px_0px_#F4F4F0] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#F4F4F0] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none w-full">
              OVERRIDE ROADMAP
            </button>
          </Card>
          
          <Card title="Log">
            <div className="space-y-6">
              {[1, 2].map(i => (
                <div key={i} className="flex items-center gap-4 group border-b-2 border-border/20 pb-4 last:border-0 last:pb-0">
                  <div className="w-12 h-12 border-2 border-border bg-[#F4F4F0] group-hover:bg-accent flex items-center justify-center text-text group-hover:text-white transition-colors duration-150 flex-shrink-0 shadow-brutal">
                    <Award size={24} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-bold font-display uppercase tracking-wider text-text">UX BRUTALIST {i}</h4>
                    <p className="text-xs font-mono font-bold text-textMuted uppercase tracking-widest mt-1">LOG: {i * 10}H</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
