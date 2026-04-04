import { User, Mail, Target, Award, Save, AlertOctagon } from 'lucide-react';
import Card from '../components/Card';

const Profile = () => {
  return (
    <div className="space-y-12 pb-12 max-w-4xl mx-auto">
      <div className="mb-6 border-b-4 border-border pb-6 flex items-end justify-between">
        <div className="flex gap-6 items-end">
          <div className="w-24 h-24 border-4 border-border bg-accent flex items-center justify-center text-4xl font-display font-bold text-white shadow-brutal">
            JD
          </div>
          <div className="mb-1">
            <h1 className="text-5xl font-display font-bold uppercase tracking-tighter text-text mb-2">John Doe</h1>
            <div className="bg-text text-background font-mono font-bold uppercase tracking-widest text-xs inline-block px-3 py-1 shadow-brutal border-2 border-border">
               LEVEL 03 CLEARANCE
            </div>
          </div>
        </div>
      </div>

      <Card title="Operator Parameters" className="bg-[#F4F4F0]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-4">
          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Operator Alias</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input type="text" className="input-field pl-12 h-14 font-bold text-lg shadow-brutal border-2 border-border" defaultValue="JOHN DOE" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input type="email" className="input-field pl-12 h-14 font-bold text-lg shadow-brutal border-2 border-border" defaultValue="USER@SYSTEM.COM" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Primary Directive</label>
            <div className="relative">
              <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <input type="text" className="input-field pl-12 h-14 font-bold text-lg shadow-brutal border-2 border-border" defaultValue="LEARN REACT" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold font-mono uppercase tracking-widest text-text">Access Tier</label>
            <div className="relative">
              <Award className="absolute left-4 top-1/2 -translate-y-1/2 text-text" size={20} strokeWidth={2.5} />
              <select className="input-field pl-12 appearance-none bg-card h-14 font-bold text-lg cursor-pointer shadow-brutal border-2 border-border">
                <option value="beginner">01 - RECRUIT</option>
                <option value="intermediate">02 - ADVANCED</option>
                <option value="advanced">03 - EXPERT</option>
              </select>
            </div>
          </div>
        </div>

        <div className="pt-8 flex justify-end border-t-2 border-border/20 mt-8">
          <button className="btn-primary flex items-center justify-center gap-3 w-full md:w-auto text-lg h-14 px-8">
             COMMIT CHANGES <Save size={20} className="mb-[2px]" strokeWidth={2.5} />
          </button>
        </div>
      </Card>
      
      <div className="brutal-card bg-card border-4 border-primary p-8 shadow-[8px_8px_0px_#FF3B00]">
        <div className="flex items-center gap-4 mb-4">
           <AlertOctagon size={28} className="text-primary" strokeWidth={3} />
           <h3 className="text-xl font-display font-bold uppercase tracking-wider text-text">TERMINATE PROTOCOL</h3>
        </div>
        <p className="font-mono text-sm uppercase text-text font-bold mb-6 tracking-wide">
          Execution of this module will permanently erase all operator telemetry. This action is irreversible.
        </p>
        <button className="bg-text text-white border-2 border-border px-8 py-3 font-bold uppercase tracking-wider transition-all duration-75 shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none hover:bg-primary hover:border-primary border-4 text-sm">
          EXECUTE PURGE
        </button>
      </div>
    </div>
  );
};

export default Profile;
