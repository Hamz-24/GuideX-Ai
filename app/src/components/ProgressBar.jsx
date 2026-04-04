const ProgressBar = ({ progress, label, color = "bg-text", className = "" }) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-end mb-2 font-mono uppercase tracking-widest text-[10px]">
          <span className="text-text font-bold text-xs">{label}</span>
          <span className="text-text bg-background border-2 border-border px-2 py-0.5 shadow-brutal text-sm font-bold">{Math.min(100, Math.max(0, progress))}%</span>
        </div>
      )}
      <div className="h-4 w-full bg-background overflow-hidden border-2 border-border">
        <div 
          className={`h-full ${color} transition-all duration-1000 ease-out border-r-2 border-border relative`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        >
          {/* Diagonal slash pattern for the filled bar */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, #fff 5px, #fff 10px)' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
