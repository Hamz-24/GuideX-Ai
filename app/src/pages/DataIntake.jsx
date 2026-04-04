import { CheckSquare, Database } from 'lucide-react';
import Card from '../components/Card';

const DataIntake = () => {
  const intakeLog = [
    {
      id: 1,
      concept: "JSX COMPILER MECHANICS",
      body: "JSX is not HTML. It is syntactic sugar for React.createElement(). The compiler translates tags into function calls, meaning all attributes must be camelCase JS properties (e.g. className).",
      status: "pending"
    },
    {
      id: 2,
      concept: "EVENT BUBBLING",
      body: "DOM events propagate upwards from the target element. To stop this mechanical propagation, execute e.stopPropagation() within the handler.",
      status: "acknowledged"
    }
  ];

  return (
    <div className="space-y-12 pb-16 w-full max-w-4xl mx-auto">
      <div className="flex justify-between items-end border-b-4 border-border pb-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter text-text mb-2">Ingestion</h1>
          <div className="bg-primary text-white font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 mt-1 shadow-brutal border-2 border-border">
             MICRO-LEARNING CORE
          </div>
        </div>
        <div className="w-16 h-16 border-4 border-border bg-text text-white flex items-center justify-center shadow-brutal">
          <Database size={32} strokeWidth={2.5} />
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-[#F4F4F0] border-4 border-border shadow-brutal p-8 relative overflow-hidden">
          {/* Decorative Tape element */}
          <div className="absolute top-0 right-12 w-24 h-6 bg-[#E0E0E0] border-x-2 border-b-2 border-border rotate-2 transform origin-top-right mix-blend-multiply opacity-80" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)", backgroundSize: "100% 4px" }}></div>
          
          <h3 className="font-mono text-sm uppercase tracking-widest text-textMuted font-bold mb-8">DAILY INGESTION: {new Date().toLocaleDateString()}</h3>
          
          <div className="space-y-1">
             <h2 className="text-3xl font-display font-bold text-text uppercase border-b-2 border-border pb-4">{intakeLog[0].concept}</h2>
             <p className="text-lg font-mono font-medium leading-relaxed pt-4 text-text">{intakeLog[0].body}</p>
          </div>

          <div className="mt-12">
            <button className="btn-primary w-full h-16 text-xl flex justify-center items-center gap-3">
               ACKNOWLEDGE DATA <CheckSquare size={24} strokeWidth={3} />
            </button>
          </div>
        </div>

        <Card title="DATA ARCHIVE" className="bg-[#F4F4F0]">
          <div className="space-y-4">
             {intakeLog.slice(1).map(log => (
               <div key={log.id} className="border-2 border-border p-4 bg-card opacity-70 flex justify-between items-center group hover:opacity-100 transition-opacity">
                 <div>
                   <h4 className="font-display font-bold uppercase text-lg text-text">{log.concept}</h4>
                 </div>
                 <div className="bg-text text-card px-2 py-1 font-mono text-[10px] uppercase font-bold tracking-widest">
                   ACKNOWLEDGED
                 </div>
               </div>
             ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DataIntake;
