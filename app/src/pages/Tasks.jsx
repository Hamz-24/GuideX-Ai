import { Plus } from 'lucide-react';
import Card from '../components/Card';
import TaskItem from '../components/TaskItem';

const Tasks = () => {
  const pendingTasks = [
    { id: 1, title: 'Analyze Grid Alignment', time: '1:00 PM', status: 'Pending' },
    { id: 2, title: 'Review Structural Harmony', time: '3:30 PM', status: 'Pending' },
    { id: 3, title: 'Implement Neo-Brutalism', time: '8:00 PM', status: 'Pending' },
  ];

  const completedTasks = [
    { id: 4, title: 'Complete Setup Phase', time: '10:00 AM', status: 'Done' },
    { id: 5, title: 'Architect System Rules', time: 'Yesterday', status: 'Done' },
  ];

  return (
    <div className="space-y-12 pb-16 w-full max-w-5xl mx-auto">
      <div className="flex justify-between items-end border-b-4 border-border pb-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter text-text mb-2">Focus</h1>
          <div className="bg-text text-background font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1">
             Action Items
          </div>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={20} strokeWidth={2.5} />
          <span>NEW ITEM</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="ACTIVE">
          <div className="space-y-4">
            {pendingTasks.map((task) => (
              <TaskItem key={task.id} title={task.title} time={task.time} status={task.status} />
            ))}
          </div>
        </Card>

        <Card title="ARCHIVED" className="bg-[#F4F4F0]">
          <div className="space-y-4 opacity-80">
            {completedTasks.map((task) => (
              <TaskItem key={task.id} title={task.title} time={task.time} status={task.status} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Tasks;
