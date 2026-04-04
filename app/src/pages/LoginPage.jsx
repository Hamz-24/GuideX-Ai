import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock } from 'lucide-react';
import Card from '../components/Card';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative">
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-3">
        <div className="w-10 h-10 border-4 border-border bg-primary flex items-center justify-center font-bold text-white shadow-brutal">
          GDX
        </div>
      </Link>

      <div className="brutal-card w-full max-w-md bg-white">
        <div className="p-8 border-b-4 border-border bg-[#F4F4F0] text-center">
           <h2 className="text-4xl font-display font-bold uppercase tracking-tighter text-text mb-2">AUTH_PORTAL</h2>
           <div className="bg-text text-background font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 shadow-brutal border-2 border-border">
             ENTER CREDENTIALS
          </div>
        </div>

        <form onSubmit={handleLogin} className="p-8 space-y-6 bg-card">
          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Email Parameter</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input 
                type="email" 
                className="input-field pl-12 h-14 font-bold text-lg" 
                placeholder="USER@SYSTEM.COM" 
                defaultValue="user@guidex.ai"
                required 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Access Key</label>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input 
                type="password" 
                className="input-field pl-12 h-14 font-bold text-lg" 
                placeholder="••••••••" 
                defaultValue="password123"
                required 
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full h-16 flex items-center justify-center gap-3 mt-6 text-xl">
            INITIALIZE LOGIN <ArrowRight size={24} strokeWidth={3} />
          </button>
        </form>

        <div className="p-6 border-t-2 border-border bg-[#F4F4F0] text-center">
          <p className="text-sm text-text font-bold font-mono tracking-widest uppercase">
            NO ACCESS? <Link to="/signup" className="text-primary hover:underline hover:text-primaryHover font-black">REQUEST ENTRY</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
