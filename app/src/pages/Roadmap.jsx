import { CheckSquare, Square, Lock } from 'lucide-react';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

const Roadmap = () => {
  const levels = [
    {
      id: 'beginner',
      title: '01. Fundamentals',
      progress: 100,
      status: 'completed',
      steps: [
        { name: 'HTML & CSS Basics', completed: true },
        { name: 'JavaScript Fundamentals', completed: true },
        { name: 'Git & Version Control', completed: true },
        { name: 'Basic React Hooks', completed: true },
      ]
    },
    {
      id: 'intermediate',
      title: '02. Advanced Concepts',
      progress: 45,
      status: 'in-progress',
      steps: [
        { name: 'React Context & Routing', completed: true },
        { name: 'Tailwind CSS Mastery', completed: false },
        { name: 'API Integration & Fetching', completed: false },
        { name: 'State Management (Redux/Zustand)', completed: false },
      ]
    },
    {
      id: 'advanced',
      title: '03. Architecture',
      progress: 0,
      status: 'locked',
      steps: [
        { name: 'Next.js & SSR', completed: false },
        { name: 'Testing (Jest/Cypress)', completed: false },
        { name: 'Performance Optimization', completed: false },
        { name: 'CI/CD & Deployment', completed: false },
      ]
    }
  ];

  const getStatusIcon = (status, index) => {
    if (status === 'completed') return <CheckSquare className="text-white" size={24} strokeWidth={3} />;
    if (status === 'in-progress') return <Square className="text-white animate-pulse" size={24} strokeWidth={3} />;
    return <Lock className="text-textMuted" size={24} strokeWidth={3} />;
  };

  return (
    <div className="space-y-12 pb-16 relative max-w-5xl mx-auto">
      <div className="mb-6 border-b-4 border-border pb-6">
        <h1 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter text-text mb-2">Roadmap</h1>
        <div className="bg-text text-background font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 mt-1">
           TRAJECTORY PLOTTED
        </div>
      </div>

      <div className="relative">
        {/* Continuous track line */}
        <div className="absolute left-[39px] top-4 bottom-4 w-1 bg-border hidden md:block"></div>

        <div className="space-y-16">
          {levels.map((level, index) => (
            <div key={level.id} className="relative flex flex-col md:flex-row gap-8">
              {/* Timeline marker */}
              <div className="hidden md:flex flex-col items-center z-10 w-[80px]">
                <div className={`w-14 h-14 flex items-center justify-center border-4 border-border shadow-brutal ${
                  level.status === 'completed' ? 'bg-text' : 
                  level.status === 'in-progress' ? 'bg-primary' : 'bg-[#F4F4F0]'
                }`}>
                  {getStatusIcon(level.status, index)}
                </div>
              </div>

              <Card className={`flex-1 ${level.status === 'locked' ? 'opacity-60 grayscale bg-[#eaeaeb]' : 'bg-card'}`}>
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-display font-bold uppercase text-text">{level.title}</h2>
                    <span className="font-mono text-xs font-bold px-2 py-1 border-2 border-border tracking-widest">{level.status.toUpperCase()}</span>
                  </div>
                  <ProgressBar progress={level.progress} color={level.status === 'completed' ? 'bg-text' : 'bg-primary'} />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                  {level.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-[#F4F4F0] border-2 border-border shadow-[2px_2px_0px_#09090B]">
                      {step.completed ? (
                        <CheckSquare size={20} className="text-text flex-shrink-0" strokeWidth={3} />
                      ) : (
                        <Square size={20} className="text-border/40 flex-shrink-0" strokeWidth={3} />
                      )}
                      <span className={`text-sm font-bold font-mono tracking-wide ${step.completed ? 'text-text uppercase' : 'text-textMuted uppercase line-through'}`}>
                        {step.name}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
