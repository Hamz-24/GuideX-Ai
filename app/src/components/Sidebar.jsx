import { 
  Home, 
  Map, 
  CheckSquare, 
  MessageSquare, 
  BarChart, 
  Settings,
  BrainCircuit,
  Database,
  Network,
  Archive
} from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { icon: Home, label: 'DASHBOARD', path: '/dashboard' },
    { icon: Database, label: 'INTAKE', path: '/intake' },
    { icon: MessageSquare, label: 'MENTOR', path: '/mentor' },
    { icon: Map, label: 'ROADMAPS', path: '/roadmap' },
    { icon: Network, label: 'BLUEPRINT', path: '/blueprint' },
    { icon: CheckSquare, label: 'FOCUS', path: '/tasks' },
    { icon: Archive, label: 'VAULT', path: '/vault' },
    { icon: BarChart, label: 'INSIGHTS', path: '/report' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-[300px] h-screen bg-card border-r-2 border-border relative z-20">
      <div className="p-8 border-b-2 border-border flex items-center justify-between">
        <span className="font-display font-bold text-3xl tracking-tighter uppercase text-text">Guidex</span>
        <BrainCircuit size={28} className="text-primary" />
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 border-2 transition-all duration-75 font-bold font-mono text-sm tracking-wider uppercase ${
                isActive 
                  ? 'bg-text text-card border-text shadow-brutal translate-x-[-2px] translate-y-[-2px]' 
                  : 'bg-card text-text border-transparent hover:border-border hover:shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px]'
              }`
            }
          >
            <item.icon size={20} className="stroke-[2.5]" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mx-4 mb-4 border-2 border-border bg-[#F4F4F0] brutal-card !shadow-none">
        <div className="flex flex-col items-start gap-1">
          <div className="text-sm font-bold font-display uppercase tracking-widest text-text">DEEP WORK</div>
          <p className="text-xs font-mono text-textMuted mb-2">Eliminate input. Output only.</p>
          <Link to="/focus" className="bg-primary text-white border-2 border-border px-6 py-2.5 font-bold uppercase tracking-wider transition-all duration-75 shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-active active:translate-x-[4px] active:translate-y-[4px] active:shadow-none w-full text-xs text-center block">ACTIVATE FOCUS</Link>
        </div>
      </div>
      
      <div className="p-6 border-t-2 border-border bg-card flex items-center justify-between cursor-pointer hover:bg-border/5 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border-2 border-border bg-accent flex-shrink-0 flex items-center justify-center font-bold text-white uppercase font-display shadow-brutal">
            JD
          </div>
          <div>
            <p className="text-sm font-bold uppercase font-display tracking-wider text-text">JOHN DOE</p>
            <p className="text-[10px] font-mono text-textMuted uppercase tracking-widest">ID: 0892A</p>
          </div>
        </div>
        <Settings size={20} className="text-text hover:text-primary transition-colors stroke-2" />
      </div>
    </aside>
  );
};

export default Sidebar;
