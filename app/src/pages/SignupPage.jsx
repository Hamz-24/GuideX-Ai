import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock, User, Target } from 'lucide-react';
import Card from '../components/Card';

const SignupPage = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 py-12 relative">
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-3">
        <div className="w-10 h-10 border-4 border-border bg-primary flex items-center justify-center font-bold text-white shadow-brutal text-sm">
          GDX
        </div>
      </Link>
      
      <div className="brutal-card w-full max-w-md bg-white">
        <div className="p-8 border-b-4 border-border bg-[#F4F4F0] text-center">
           <h2 className="text-4xl font-display font-bold uppercase tracking-tighter text-text mb-2">INIT_USER</h2>
           <div className="bg-primary text-white font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 shadow-brutal border-2 border-border">
             CREATE ACCOUNT
          </div>
        </div>

        <form onSubmit={handleSignup} className="p-8 space-y-6 bg-card">
          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Operator Alias</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input type="text" className="input-field pl-12 h-14 font-bold text-lg" placeholder="JOHN DOE" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Email Parameter</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input type="email" className="input-field pl-12 h-14 font-bold text-lg" placeholder="USER@SYSTEM.COM" required />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Access Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input type="password" className="input-field pl-12 h-14 font-bold text-lg" placeholder="••••••••" required />
            </div>
          </div>

          <div className="space-y-2">
             <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Primary Directive</label>
            <div className="relative">
              <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input type="text" className="input-field pl-12 h-14 font-bold text-lg" placeholder="E.G. LEARN REACT" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Current Tier</label>
            <select className="input-field appearance-none h-14 font-bold text-lg cursor-pointer bg-[#F4F4F0]" required>
              <option value="beginner">01 - RECRUIT</option>
              <option value="intermediate">02 - ADVANCED</option>
              <option value="advanced">03 - EXPERT</option>
            </select>
          </div>

          <button type="submit" className="btn-primary w-full h-16 flex items-center justify-center gap-3 mt-8 text-xl">
            REGISTER PROFILE <ArrowRight size={24} strokeWidth={3} />
          </button>
        </form>

        <div className="p-6 border-t-2 border-border bg-[#F4F4F0] text-center">
          <p className="text-sm text-text font-bold font-mono tracking-widest uppercase">
            HAVE CLEARANCE? <Link to="/login" className="text-primary hover:underline hover:text-primaryHover font-black">LOGIN</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
