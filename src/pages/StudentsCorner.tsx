import { FadeIn } from '../components/ui/FadeIn';
import { Play, Quote } from 'lucide-react';

const QUOTES = [
  { text: "English helps me express my ideas and connect with people from around the globe.", student: "Sarah, Class 4" },
  { text: "I enjoy learning through games and activities. It makes complex grammar feel like a puzzle!", student: "Ahmed, Class 3" },
  { text: "Watching movies in English has improved my pronunciation more than anything else.", student: "Linda, Class 5" },
];

export default function StudentsCorner() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark-blue mb-4">
            🧑‍🎓 Voices of Our Students
          </h1>
          <p className="text-slate-500 text-lg font-medium">Celebrating the creative work and opinions of our language learners.</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Video Box */}
        <FadeIn direction="right">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-brand-dark-blue uppercase tracking-tight">Student Speeches</h2>
            <div className="relative aspect-video bg-brand-dark-blue rounded-3xl overflow-hidden group cursor-pointer shadow-2xl ring-4 ring-white">
              <img
                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1200"
                alt="Students presenting"
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-brand-yellow rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-brand-dark-blue fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white drop-shadow-md">
                <p className="text-xs font-black uppercase tracking-widest text-brand-yellow mb-1 bg-brand-dark-blue/40 backdrop-blur-sm px-2 py-0.5 rounded inline-block">Featured Highlight</p>
                <h3 className="text-xl font-black">Annual English Day Highlight Reel 2025</h3>
              </div>
            </div>
            <p className="text-slate-600 italic font-medium border-l-4 border-brand-yellow pl-4 py-2">
              "In these videos, students present their research on climate change, cultural heritage, and the future of technology, all in fluent English."
            </p>
          </div>
        </FadeIn>

        {/* Quote Cards */}
        <div className="space-y-8">
          <h2 className="text-3xl font-black text-brand-dark-blue uppercase tracking-tight">What Students Say</h2>
          <div className="grid gap-4">
            {QUOTES.map((quote, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} direction="left">
                <div className="vibrant-card !p-8 relative group">
                  <div className="absolute top-4 right-8 text-brand-blue/5 group-hover:text-brand-blue/10 transition-colors pointer-events-none">
                    <Quote size={80} fill="currentColor" />
                  </div>
                  <p className="text-lg text-slate-700 font-medium italic mb-6 relative z-10 leading-relaxed">"{quote.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-1 bg-brand-yellow rounded-full" />
                    <p className="text-brand-blue font-black uppercase tracking-widest text-xs">— {quote.student}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
