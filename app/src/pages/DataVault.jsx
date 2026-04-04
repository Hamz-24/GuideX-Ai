import { Library, Link2, FileCode, BookOpen, Download } from 'lucide-react';

const DataVault = () => {
  const vaultItems = [
    { id: 'REC-001', type: 'code', title: 'React Array mapping rules', date: '2024-03-20', icon: FileCode },
    { id: 'REC-002', type: 'link', title: 'MDN Web Docs: CSS Flexbox', date: '2024-03-21', icon: Link2 },
    { id: 'REC-003', type: 'book', title: 'Eloquent JavaScript - Ch 3', date: '2024-03-22', icon: BookOpen },
    { id: 'REC-004', type: 'code', title: 'Brutalist Button CSS Class', date: '2024-03-23', icon: FileCode },
  ];

  return (
    <div className="space-y-12 pb-16 w-full max-w-5xl mx-auto">
      <div className="flex justify-between items-end border-b-4 border-border pb-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter text-text mb-2">Vault</h1>
          <div className="bg-text text-background font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 shadow-brutal border-2 border-border mt-1">
             RECORDS ARCHIVE
          </div>
        </div>
        <div className="w-16 h-16 border-4 border-border bg-[#F4F4F0] text-text flex items-center justify-center shadow-brutal">
          <Library size={32} strokeWidth={2.5} />
        </div>
      </div>

      <div className="bg-[#F4F4F0] border-4 border-border shadow-brutal overflow-hidden">
         {/* Table Header */}
         <div className="grid grid-cols-12 border-b-4 border-border bg-text text-card font-mono font-bold uppercase tracking-widest text-[10px] md:text-xs">
            <div className="col-span-2 p-4 border-r-2 border-border/30">ID</div>
            <div className="col-span-1 p-4 border-r-2 border-border/30 flex justify-center">TYPE</div>
            <div className="col-span-6 p-4 border-r-2 border-border/30">TITLE / REFERENCE</div>
            <div className="col-span-2 p-4 border-r-2 border-border/30 hidden md:block">DATE_LOGGED</div>
            <div className="col-span-3 md:col-span-1 p-4 text-center">ACTION</div>
         </div>
         
         {/* Table Body */}
         <div className="flex flex-col bg-card">
            {vaultItems.map((item, index) => (
               <div key={item.id} className={`grid grid-cols-12 border-b-2 border-border hover:bg-[#F4F4F0] transition-colors ${index === vaultItems.length -1 ? 'border-b-0' : ''}`}>
                  <div className="col-span-2 p-4 border-r-2 border-border font-mono text-xs font-bold text-text flex items-center justify-start">
                     {item.id}
                  </div>
                  <div className="col-span-1 p-0 border-r-2 border-border flex items-center justify-center">
                     <item.icon size={18} strokeWidth={3} className="text-textMuted" />
                  </div>
                  <div className="col-span-6 p-4 border-r-2 border-border font-display font-bold uppercase text-lg text-text flex items-center truncate">
                     {item.title}
                  </div>
                  <div className="col-span-2 p-4 border-r-2 border-border font-mono text-xs font-bold text-textMuted flex items-center hidden md:flex">
                     {item.date}
                  </div>
                  <div className="col-span-3 md:col-span-1 p-4 flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-colors group">
                     <Download size={20} strokeWidth={3} className="text-text group-hover:text-white" />
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default DataVault;
