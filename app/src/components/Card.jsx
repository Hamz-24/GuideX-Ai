const Card = ({ children, title, className = "", amber = false, dark = false }) => {
  return (
    <div className={`brutal-card flex flex-col relative overflow-visible ${className}`}>
      {/* Decorative architectural notch */}
      <div className={`absolute top-0 right-0 w-8 h-2 border-l-2 border-b-2 border-border z-10 ${dark ? 'bg-text' : 'bg-[#F4F4F0]'}`} style={{ marginTop: '-2px', marginRight: '-2px'}}></div>
      
      {title && (
        <div className={`p-4 md:p-6 border-b-2 border-border flex justify-between items-center ${dark ? 'bg-text' : 'bg-background/50'}`}>
          <h3 className={`text-lg md:text-xl font-display font-bold uppercase tracking-widest ${dark ? 'text-[#F4F4F0]' : 'text-text'}`}>{title}</h3>
          {amber && <div className="w-3 h-3 bg-primary border-2 border-border rounded-full animate-pulse shadow-brutal"></div>}
        </div>
      )}
      <div className={`flex-1 p-4 md:p-6 ${dark ? 'bg-text' : 'bg-card'}`}>
        {children}
      </div>
    </div>
  );
};

export default Card;
