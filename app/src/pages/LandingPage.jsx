import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Target, Zap } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background relative flex flex-col">
      {/* Navbar */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10 border-b-4 border-border bg-[#F4F4F0]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 border-4 border-border bg-primary flex items-center justify-center font-bold text-white shadow-brutal text-xl">
            GDX
          </div>
          <span className="text-3xl font-display font-bold uppercase tracking-tighter text-text">Guidex</span>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="btn-secondary">Login</Link>
          <Link to="/signup" className="btn-primary hidden md:flex">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative z-10 py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-text text-background border-2 border-border mb-8 shadow-[4px_4px_0px_#FF3B00] font-bold font-mono text-sm uppercase tracking-widest">
          <Zap size={16} strokeWidth={3} />
          <span>Structural Learning Protocol</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-display font-bold text-text mb-6 tracking-tighter max-w-5xl uppercase leading-[0.9]">
          The Intelligent <br />
          <span className="text-white custom-stroke bg-text inline-block px-4 py-2 mt-2 -rotate-2 border-4 border-border shadow-brutal">
            Blueprint
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-text font-medium max-w-3xl mb-12 border-l-4 border-primary pl-6 text-left">
          Eradicate the noise. Track your progress with mechanical precision using AI-driven structural roadmaps.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
          <Link to="/signup" className="btn-primary flex items-center justify-center gap-2 text-xl px-10 py-5">
            INITIALIZE SEQUENCE
            <ArrowRight size={24} strokeWidth={3} />
          </Link>
        </div>

        {/* Feature Cards Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-6xl mx-auto w-full text-left">
          <div className="brutal-card p-8 bg-[#F4F4F0] hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 border-4 border-border bg-primary text-white flex items-center justify-center shadow-brutal mb-6">
              <Brain size={32} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-display font-bold text-text mb-2 uppercase">Smart Generation</h3>
            <p className="text-textMuted font-medium text-lg leading-snug">Personalized roadmaps and rigid goals generated instantly.</p>
          </div>
          <div className="brutal-card p-8 bg-[#F4F4F0] hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 border-4 border-border bg-accent text-white flex items-center justify-center shadow-brutal mb-6">
              <Target size={32} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-display font-bold text-text mb-2 uppercase">Telemetry Tracking</h3>
            <p className="text-textMuted font-medium text-lg leading-snug">Visualization of your mechanical advancement over time.</p>
          </div>
          <div className="brutal-card p-8 bg-text text-[#F4F4F0] hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 border-4 border-card bg-card text-text flex items-center justify-center shadow-[4px_4px_0px_#FF3B00] mb-6">
              <Zap size={32} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-display font-bold text-[#F4F4F0] mb-2 uppercase">Deep Focus</h3>
            <p className="text-card/70 font-medium text-lg leading-snug whitespace-nowrap overflow-hidden text-ellipsis">Eliminate input. Output only.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
