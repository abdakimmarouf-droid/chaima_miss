import { FadeIn } from '../components/ui/FadeIn';
import { Trophy, Star, Users, Heart } from 'lucide-react';

const AWARDS = [
  {
    title: 'Best Speaker',
    desc: 'Awarded for exceptional clarity, confidence, and vocabulary in student speeches.',
    icon: Star,
    color: 'bg-amber-100 text-amber-600',
    iconColor: 'amber',
  },
  {
    title: 'Best Country Booth',
    desc: 'Awarded to the team with the most creative and informative national display.',
    icon: Trophy,
    color: 'bg-blue-100 text-blue-600',
    iconColor: 'blue',
  },
  {
    title: 'Best Drama',
    desc: 'Recognition for the most engaging and linguistically accurate theatrical performance.',
    icon: Users,
    color: 'bg-emerald-100 text-emerald-600',
    iconColor: 'emerald',
  },
  {
    title: 'Best Team Work',
    desc: 'Celebrating groups that displayed outstanding cooperation and mutual support.',
    icon: Heart,
    color: 'bg-rose-100 text-rose-600',
    iconColor: 'rose',
  },
];

export default function Awards() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark-blue mb-4">
            🏅 Celebration of Excellence
          </h1>
          <p className="text-slate-500 text-lg font-medium">Honoring the hard work and linguistic achievements of our students.</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {AWARDS.map((award, idx) => (
          <FadeIn key={award.title} delay={idx * 0.1}>
            <div className="vibrant-card !p-10 h-full text-center items-center group">
              <div className={`${award.color} w-24 h-24 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-sm ring-4 ring-white`}>
                <award.icon size={44} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-blue mb-2 block">Category</span>
              <h2 className="text-xl font-black text-brand-dark-blue uppercase tracking-tight mb-4">{award.title}</h2>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                {award.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Motivational Section */}
      <FadeIn delay={0.3}>
        <div className="mt-24 bg-brand-blue rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <svg width="400" height="400" viewBox="0 0 100 100" fill="white">
              <circle cx="50" cy="50" r="40" />
            </svg>
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <Trophy size={80} className="mx-auto mb-8 text-brand-yellow drop-shadow-lg" />
            <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight">Congratulations <span className="text-brand-yellow">to everyone!</span></h2>
            <p className="text-xl text-blue-100 font-light max-w-2xl mx-auto mb-10 opacity-80 leading-relaxed">
              Whether you won a trophy or participated for the first time, your effort contributes to a richer learning experience for everyone at Mohamed Lamine Debaghine.
            </p>
            <div className="inline-block px-10 py-4 bg-brand-yellow text-brand-dark-blue rounded-full font-black uppercase tracking-widest text-sm shadow-xl hover:scale-105 transition-transform cursor-pointer">
              Keep Learning, Keep Growing!
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
