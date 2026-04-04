import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const DashboardLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden selection:bg-primary selection:text-white">
      <Sidebar />
      <div className="flex-1 md:ml-[300px] flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Top Nav */}
        <div className="md:hidden p-4 border-b-2 border-border bg-card flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-border bg-primary flex items-center justify-center font-bold font-display uppercase tracking-wider text-white shadow-brutal">
              GDX
            </div>
          </div>
        </div>
        
        <main className="flex-1 overflow-y-auto px-4 py-8 md:p-12 scroll-smooth bg-background">
          <div className="max-w-[1400px] mx-auto h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
