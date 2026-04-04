import { Send, TerminalSquare } from 'lucide-react';
import ChatBubble from '../components/ChatBubble';

const Mentor = () => {
  const conversation = [
    { id: 1, text: "SYSTEM ALLOCATED. I AM YOUR MENTOR PROCESS. AWAITING INPUT.", isAI: true, time: "10:00:04" },
    { id: 2, text: "I need to understand the mechanics of Neo-Brutalism in CSS.", isAI: false, time: "10:05:12" },
    { id: 3, text: "PROCESSING. Neo-Brutalism requires pure contrast, strict architectural grid alignment, and thick borders. Apply `box-shadow: 4px 4px 0px #000;` and `border: 2px solid #000;`. Remove all gradients and blur filters.", isAI: true, time: "10:06:01" },
    { id: 4, text: "Understood. The structure is raw and utilitarian.", isAI: false, time: "10:10:44" },
    { id: 5, text: "CORRECT. It is the digital equivalent of exposed concrete. Here is an implementation frame:\n\n```css\n.brutal-card {\n  background: #FFF;\n  border: 2px solid #000;\n  box-shadow: 4px 4px 0px #000;\n}\n```", isAI: true, time: "10:11:02" },
  ];

  return (
    <div className="h-full flex flex-col max-h-[calc(100vh-6rem)] max-w-5xl mx-auto w-full">
      <div className="mb-6 border-b-4 border-border pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-display font-bold uppercase tracking-tighter text-text mb-2">Mentor</h1>
          <div className="bg-primary text-white font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 shadow-brutal border-2 border-border">
             Process Active
          </div>
        </div>
        <div className="w-16 h-16 border-4 border-border bg-card flex items-center justify-center text-text shadow-brutal">
          <TerminalSquare size={32} strokeWidth={2.5} />
        </div>
      </div>

      <div className="flex-1 brutal-card flex flex-col overflow-hidden bg-background">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth border-b-2 border-border">
          <div className="w-full flex justify-center mb-10">
             <div className="px-4 py-2 border-2 border-border bg-card shadow-brutal text-xs font-mono font-bold text-text uppercase tracking-widest">
               LOG: {new Date().toLocaleDateString()}
             </div>
          </div>
          {conversation.map((msg) => (
            <ChatBubble 
              key={msg.id} 
              message={msg.text} 
              isAI={msg.isAI} 
              timestamp={msg.time} 
            />
          ))}
        </div>
        
        <div className="p-6 bg-card">
          <div className="flex items-center gap-4">
            <input 
              type="text" 
              className="flex-1 border-2 border-border bg-[#F4F4F0] px-6 py-4 font-mono text-sm font-bold placeholder:text-textMuted focus:outline-none focus:ring-0 shadow-brutal transition-all"
              placeholder="AWAITING INPUT..."
            />
            <button className="h-14 w-14 border-2 border-border bg-text text-white flex items-center justify-center shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#09090B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex-shrink-0">
              <Send size={24} strokeWidth={2.5} className="mr-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mentor;
