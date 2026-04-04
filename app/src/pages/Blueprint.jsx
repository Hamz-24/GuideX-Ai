import { Server, Monitor, Database, GitBranch, TerminalSquare, FileDigit } from 'lucide-react';
import Card from '../components/Card';

const Blueprint = () => {
  return (
    <div className="space-y-12 pb-16 w-full max-w-5xl mx-auto">
      <div className="flex justify-between items-end border-b-4 border-border pb-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter text-text mb-2">Blueprint</h1>
          <div className="bg-text text-background font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 shadow-brutal border-2 border-border mt-1">
             ARCHITECTURE SCHEMATIC
          </div>
        </div>
        <div className="hidden md:flex gap-4">
           <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest"><div className="w-3 h-3 bg-primary border-2 border-border shadow-brutal"></div> Active</div>
           <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest"><div className="w-3 h-3 bg-text border-2 border-border shadow-brutal"></div> Secured</div>
           <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest opacity-50"><div className="w-3 h-3 bg-[#F4F4F0] border-2 border-border shadow-[2px_2px_0px_#000]"></div> Locked</div>
        </div>
      </div>

      <div className="relative bg-[#F4F4F0] border-4 border-border shadow-brutal p-8 md:p-16 overflow-hidden min-h-[600px] flex items-center justify-center">
         {/* Blueprint Grid Lines generated in CSS */}
         
         <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center gap-16">
            {/* Connection Lines rendered with borders */}
            <div className="absolute top-[80px] bottom-[80px] left-1/2 w-1 bg-border -translate-x-1/2 z-0"></div>
            
            {/* Node 1 */}
            <div className="relative z-10 flex flex-col items-center group">
               <div className="w-20 h-20 bg-text text-card border-4 border-border flex items-center justify-center shadow-brutal mb-4 group-hover:-translate-y-1 transition-transform">
                  <Monitor size={36} strokeWidth={2.5} />
               </div>
               <div className="bg-card border-2 border-border px-4 py-2 text-center shadow-[4px_4px_0px_#000]">
                  <h3 className="font-display font-bold uppercase text-lg text-text">Frontend Core</h3>
                  <p className="font-mono text-xs uppercase text-textMuted font-bold tracking-widest mt-1">SECURED</p>
               </div>
            </div>

            {/* Split Level */}
            <div className="relative z-10 w-full flex justify-between px-4 md:px-24">
               <div className="absolute top-[40px] left-1/2 w-[calc(100%-8rem)] md:w-[calc(100%-16rem)] h-1 bg-border -translate-x-1/2 -z-10"></div>
               
               <div className="relative flex flex-col items-center group">
                  <div className="w-20 h-20 bg-primary text-card border-4 border-border flex items-center justify-center shadow-brutal mb-4 group-hover:-translate-y-1 transition-transform animate-pulse">
                     <FileDigit size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-card border-2 border-border px-4 py-2 text-center shadow-[4px_4px_0px_#FF3B00]">
                     <h3 className="font-display font-bold uppercase text-lg text-text">React Engine</h3>
                     <p className="font-mono text-xs uppercase text-primary font-bold tracking-widest mt-1">ACTIVE NODE</p>
                  </div>
               </div>

               <div className="relative flex flex-col items-center group">
                  <div className="w-20 h-20 bg-text text-card border-4 border-border flex items-center justify-center shadow-brutal mb-4 group-hover:-translate-y-1 transition-transform">
                     <TerminalSquare size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-card border-2 border-border px-4 py-2 text-center shadow-[4px_4px_0px_#000]">
                     <h3 className="font-display font-bold uppercase text-lg text-text">Build Tools</h3>
                     <p className="font-mono text-xs uppercase text-textMuted font-bold tracking-widest mt-1">SECURED</p>
                  </div>
               </div>
            </div>

            {/* Final Node */}
            <div className="relative z-10 flex flex-col items-center group opacity-50 grayscale">
               <div className="w-20 h-20 bg-[#eaeaeb] text-text border-4 border-border flex items-center justify-center shadow-[4px_4px_0px_#000] mb-4">
                  <Server size={36} strokeWidth={2.5} />
               </div>
               <div className="bg-card border-2 border-border px-4 py-2 text-center shadow-[4px_4px_0px_#000]">
                  <h3 className="font-display font-bold uppercase text-lg text-text">Backend API</h3>
                  <p className="font-mono text-xs uppercase text-textMuted font-bold tracking-widest mt-1">LOCKED</p>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
};

export default Blueprint;
