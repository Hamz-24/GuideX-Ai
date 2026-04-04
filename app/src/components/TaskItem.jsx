import { Check, Clock } from 'lucide-react';

const TaskItem = ({ title, time, status }) => {
  const isDone = status === 'Done';
  
  return (
    <div className={`group flex items-center gap-4 p-3 md:p-4 border-2 transition-all duration-75 relative bg-card ${
      isDone 
        ? 'border-border/20 opacity-60' 
        : 'border-border hover:shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px]'
    }`}>
      <button 
        className={`w-8 h-8 flex items-center justify-center border-2 flex-shrink-0 transition-colors ${
          isDone 
            ? 'bg-text border-text text-card' 
            : 'bg-card border-border text-transparent hover:bg-border/10'
        }`}
      >
        <Check size={18} className={isDone ? "opacity-100" : "opacity-0 group-hover:opacity-40 transition-opacity text-border"} strokeWidth={4} />
      </button>
      
      <div className="flex-1 overflow-hidden flex flex-col justify-center border-r-2 border-border/20 pr-4">
        <p className={`text-[15px] truncate font-bold font-display uppercase tracking-wide ${isDone ? 'line-through text-textMuted' : 'text-text'}`}>
          {title}
        </p>
      </div>
      
      <div className="flex items-center gap-2 px-3 py-1 flex-shrink-0">
        <Clock size={16} className={isDone ? 'text-textMuted' : 'text-primary'} strokeWidth={2.5} />
        <span className={`text-xs font-mono font-bold tracking-widest uppercase ${isDone ? 'text-textMuted' : 'text-text'}`}>{time}</span>
      </div>
    </div>
  );
};

export default TaskItem;
