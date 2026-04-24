import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, BookOpen, Users, Camera, Calendar, Trophy, ChevronRight } from 'lucide-react';
import { FadeIn } from '../components/ui/FadeIn';

const FEATURES = [
  {
    title: 'Countries',
    desc: 'Explore different English-speaking countries',
    icon: Globe,
    path: '/countries',
    color: 'bg-blue-500',
  },
  {
    title: 'Activities',
    desc: 'Drama, games, debates, and more',
    icon: BookOpen,
    path: '/activities',
    color: 'bg-emerald-500',
  },
  {
    title: 'Students\' Work',
    desc: 'Speeches, poems, and videos',
    icon: Users,
    path: '/students',
    color: 'bg-indigo-500',
  },
  {
    title: 'Gallery',
    desc: 'Memories from the event',
    icon: Camera,
    path: '/gallery',
    color: 'bg-rose-500',
  },
  {
    title: 'Program',
    desc: 'Full schedule of the day',
    icon: Calendar,
    path: '/program',
    color: 'bg-amber-500',
  },
  {
    title: 'Awards',
    desc: 'Celebrate our winners',
    icon: Trophy,
    path: '/awards',
    color: 'bg-purple-500',
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523050853064-8504eb2fed05?auto=format&fit=crop&q=80&w=2000"
            alt="Students collaborating"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/95 via-brand-blue/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left w-full">
          <FadeIn direction="left">
            <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-4 leading-[1.1]">
              Connecting the World <br />
              <span className="text-brand-yellow">Through English</span>
            </h1>
            <p className="text-xl md:text-2xl font-light text-slate-100 max-w-2xl mb-10 opacity-90">
              Celebrate culture, creativity, and communication at our annual International Day event.
            </p>
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
              <Link to="/program" className="vibrant-button !py-4 !px-8 !text-sm">
                View Schedule
              </Link>
              <Link to="/countries" className="bg-white/10 backdrop-blur-md text-white py-4 px-8 rounded-full text-sm font-black uppercase tracking-widest hover:bg-white/20 transition-all">
                Explore Countries
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="bg-brand-light-blue border-l-8 border-brand-yellow p-8 md:p-12 rounded-r-3xl shadow-sm">
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark-blue mb-4">Welcome to Our English Celebration!</h2>
            <p className="text-lg md:text-xl text-brand-dark-blue/80 leading-relaxed max-w-5xl font-medium">
              This website presents our English International Day, where students explore languages, cultures, and 
              creativity through fun and interactive activities. Discover countries, watch performances, and enjoy 
              our learning journey!
            </p>
          </div>
        </FadeIn>

        {/* Quick Index / الفهرس السريع */}
        <FadeIn delay={0.2}>
          <div className="mt-16 bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-brand-yellow text-brand-dark-blue p-3 rounded-2xl font-black text-xs uppercase tracking-widest">
                  Site Index
                </div>
                <h3 className="text-xl font-bold text-slate-800">Quick Navigation</h3>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {FEATURES.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path}
                    className="px-4 py-2 bg-slate-50 hover:bg-brand-blue hover:text-white rounded-xl text-sm font-bold text-slate-600 transition-all border border-slate-100"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Feature Grid */}
      <section className="pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => (
            <FadeIn key={feature.title} delay={idx * 0.05}>
              <div className="vibrant-card h-full justify-between hover:border-brand-blue transform hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="text-4xl mb-6 bg-slate-50 w-16 h-16 flex items-center justify-center rounded-2xl">
                    <feature.icon className="w-8 h-8 text-brand-blue" />
                  </div>
                  <h3 className="text-xl font-black text-brand-dark-blue uppercase tracking-tight mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {feature.desc}
                  </p>
                </div>
                <Link to={feature.path} className="vibrant-button">
                  Explore
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
