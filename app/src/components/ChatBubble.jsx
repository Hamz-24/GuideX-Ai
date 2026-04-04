import { SquareTerminal, User } from 'lucide-react';

const ChatBubble = ({ message, isAI, timestamp }) => {
  return (
    <div className={`flex w-full ${isAI ? 'justify-start' : 'justify-end'} mb-6`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] gap-3 ${isAI ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className="flex-shrink-0 mt-1">
          <div className={`w-10 h-10 border-2 border-border flex items-center justify-center shadow-brutal ${
            isAI 
              ? 'bg-primary text-white' 
              : 'bg-card text-text'
          }`}>
            {isAI ? <SquareTerminal size={20} strokeWidth={2.5} /> : <User size={20} strokeWidth={2.5} />}
          </div>
        </div>
        
        <div className={`flex flex-col ${isAI ? 'items-start' : 'items-end'}`}>
          <div className={`border-2 border-border shadow-brutal ${
            isAI 
              ? 'bg-card text-text rounded-none' 
              : 'bg-text text-card rounded-none'
          }`}>
            {/* Header bar for bubble */}
            <div className={`border-b-2 border-border px-4 py-1.5 flex justify-between items-center ${isAI ? 'bg-[#F4F4F0]' : 'bg-border text-white'}`}>
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest">{isAI ? 'SYS_OUTPUT' : 'USER_INPUT'}</span>
            </div>
            <div className="px-5 py-4">
              <p className="text-[15px] font-sans font-medium leading-relaxed">{message}</p>
            </div>
          </div>
          {timestamp && (
            <span className="text-[10px] font-mono text-textMuted uppercase font-bold tracking-widest mt-2 px-1">
              {timestamp}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
