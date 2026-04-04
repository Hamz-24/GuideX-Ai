import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Power, XCircle, Terminal } from 'lucide-react';

const FocusConsole = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-[#09090B] text-[#F4F4F0] z-50 flex flex-col selection:bg-primary selection:text-white">
      {/* Structural Header */}
      <div className="w-full border-b-2 border-[#F4F4F0] p-6 flex justify-between items-center bg-[#09090B]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#F4F4F0] bg-primary flex items-center justify-center shadow-[4px_4px_0px_#F4F4F0]">
            <Power size={24} strokeWidth={3} className={isActive ? "text-white animate-pulse" : "text-white"} />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold uppercase tracking-widest text-[#F4F4F0]">DEEP_WORK.EXE</h1>
            <p className="font-mono text-xs text-primary uppercase tracking-widest font-bold">ALL EXTERNAL INPUTS DISABLED</p>
          </div>
        </div>
        <Link to="/dashboard" className="w-12 h-12 border-2 border-[#F4F4F0] text-[#F4F4F0] flex items-center justify-center hover:bg-primary hover:border-primary transition-colors cursor-pointer">
          <XCircle size={24} strokeWidth={2} />
        </Link>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] mx-auto w-full p-8 gap-12">
        {/* Left Column: Timer */}
        <div className="flex-1 flex flex-col justify-center items-center relative">
          {/* Brutalist Timer Container */}
           <div className="relative border-8 border-[#F4F4F0] p-12 bg-[#09090B] shadow-[16px_16px_0px_#FF3B00] w-full max-w-3xl text-center">
             <div className="absolute -top-5 left-8 bg-[#09090B] px-4 font-mono font-bold text-lg uppercase tracking-widest text-primary border-x-4 border-[#F4F4F0]">
               Primary Node Active
             </div>
             <div className="font-display font-bold tabular-nums text-[120px] md:text-[200px] leading-none tracking-tighter text-[#F4F4F0]">
               {formatTime(timeLeft)}
             </div>
           </div>

           <div className="mt-16 flex gap-6 w-full max-w-3xl">
             <button 
               onClick={toggleTimer}
               className={`flex-1 border-4 border-[#F4F4F0] text-3xl font-display font-bold uppercase tracking-wider py-6 transition-all shadow-[6px_6px_0px_#F4F4F0] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#F4F4F0] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none ${isActive ? 'bg-[#F4F4F0] text-[#09090B]' : 'bg-primary text-[#F4F4F0] border-primary'}`}
             >
               {isActive ? 'HALT PROCESS' : 'INITIALIZE SEQUENCE'}
             </button>
           </div>
        </div>

        {/* Right Column: Console / Current Task */}
        <div className="w-full lg:w-[500px] flex flex-col gap-6">
          <div className="border-4 border-[#F4F4F0] bg-[#09090B] p-6 shadow-[8px_8px_0px_#F4F4F0] flex-1 flex flex-col">
            <h3 className="text-2xl font-display font-bold uppercase tracking-widest mb-6 border-b-2 border-[#F4F4F0] pb-4">TARGET_OBJECTIVE</h3>
            <div className="border-l-4 border-primary pl-4 mb-4">
              <p className="text-xl font-mono text-[#F4F4F0] uppercase">Implement Neo-Brutalism</p>
            </div>
            
            <div className="flex-1 mt-6 flex flex-col justify-end">
               <div className="bg-[#111] border-2 border-[#F4F4F0] p-4 flex-1 flex flex-col">
                 <div className="flex items-center gap-2 mb-4 text-[#F4F4F0]/50 font-mono text-sm uppercase">
                   <Terminal size={16} />
                   <span>Output Telemetry (End of block)</span>
                 </div>
                 <textarea 
                   className="w-full flex-1 bg-transparent resize-none outline-none font-mono text-[#F4F4F0] placeholder:text-[#F4F4F0]/30"
                   placeholder="Log realizations here..."
                 />
                 <button className="w-full mt-4 border-2 border-[#F4F4F0] bg-[#F4F4F0] text-[#09090B] font-bold font-mono py-2 uppercase hover:bg-primary hover:border-primary hover:text-[#F4F4F0] transition-colors">
                   COMMIT TO LOG
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FocusConsole;
