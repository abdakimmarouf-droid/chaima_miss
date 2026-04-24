import { FadeIn } from '../components/ui/FadeIn';
import { MessageSquare, Brain, Users, Mic2 } from 'lucide-react';

const ACTIVITIES = [
  {
    title: 'Drama Performances',
    desc: 'Students act out real-life situations in English, showing their language proficiency and artistic talent.',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Quiz Challenge',
    desc: 'Teams compete in high-energy vocabulary and grammar games to test their knowledge of the English language.',
    icon: Brain,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    title: 'Debate Corner',
    desc: 'Persuasive discussions on hot topics: social media, school rules, and technology. Developing critical thinking.',
    icon: MessageSquare,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    title: 'Talent Show',
    desc: 'A stage for songs, poetry reading, and storytelling. Celebrating individual expression and confidence.',
    icon: Mic2,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
  },
];

export default function Activities() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark-blue mb-4 leading-tight">
            🎉 English Day Activities
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            Our program is packed with interactive sessions designed to engage students and celebrate cultural diversity.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ACTIVITIES.map((activity, idx) => (
          <FadeIn key={activity.title} delay={idx * 0.1} direction={idx % 2 === 0 ? 'right' : 'left'}>
            <div className="bg-white p-8 md:p-10 rounded-[2rem] border-2 border-slate-100 hover:border-brand-blue/30 transition-all flex flex-col sm:flex-row gap-8 items-start group shadow-sm">
              <div className={`flex-shrink-0 w-20 h-20 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                <activity.icon className={`w-10 h-10 ${activity.color}`} />
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-blue bg-brand-light-blue px-2 py-1 rounded">Event</span>
                  <h2 className="text-2xl font-black text-brand-dark-blue uppercase tracking-tight">{activity.title}</h2>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {activity.desc}
                </p>
                <button className="mt-6 font-black text-xs uppercase tracking-widest text-brand-blue hover:text-brand-accent-yellow transition-colors flex items-center gap-2">
                  Learn more about {activity.title} <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
