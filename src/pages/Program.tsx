import { FadeIn } from '../components/ui/FadeIn';
import { Clock } from 'lucide-react';

const SCHEDULE = [
  { time: '09:00', event: 'Opening Ceremony', desc: 'Welcome address by the Principal and national anthem.' },
  { time: '09:30', event: 'Country Presentations', desc: 'Explore student-decorated booths for various English-speaking nations.' },
  { time: '10:30', event: 'Drama Performances', desc: 'Short plays and skits performed by students across all grades.' },
  { time: '11:30', event: 'Quiz Competition', desc: 'Final round of the language and culture quiz challenge.' },
  { time: '12:30', event: 'Awards & Closing', desc: 'Recognition of winners and closing remarks.' },
];

export default function Program() {
  return (
    <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark-blue mb-4">
            ⏰ Event Schedule
          </h1>
          <p className="text-slate-500 text-lg font-medium">Join us for a full day of linguistic exploration and creative expression.</p>
        </div>
      </FadeIn>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-1/2 md:left-24 top-0 bottom-0 w-1 bg-brand-yellow/30 hidden md:block" />

        <div className="space-y-12">
          {SCHEDULE.map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.05} direction={idx % 2 === 0 ? 'right' : 'left'}>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                {/* Time Badge */}
                <div className="bg-brand-blue text-white px-6 py-3 rounded-2xl font-black shadow-xl shadow-brand-blue/20 flex items-center gap-2 min-w-[120px] justify-center h-fit border-2 border-white">
                  <Clock size={18} />
                  {item.time}
                </div>

                {/* Content */}
                <div className="bg-white p-8 rounded-[2rem] border-2 border-slate-100 shadow-sm flex-grow text-center md:text-left transition-all hover:border-brand-blue/30 group">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent-yellow bg-brand-light-blue px-2 py-1 rounded w-fit mx-auto md:mx-0">Active Session</span>
                    <h3 className="text-2xl font-black text-brand-dark-blue uppercase tracking-tight">{item.event}</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
