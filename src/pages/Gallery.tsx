import { FadeIn } from '../components/ui/FadeIn';

const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800',
    caption: 'Drama performance – Class 3',
  },
  {
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    caption: 'Country booth presentation',
  },
  {
    url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=800',
    caption: 'Quiz competition moment',
  },
  {
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800',
    caption: 'Student group discussion',
  },
  {
    url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    caption: 'Cultural flags exhibition',
  },
  {
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
    caption: 'Awards ceremony highlight',
  },
];

export default function Gallery() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark-blue mb-4">
            📸 Event Highlights
          </h1>
          <p className="text-slate-500 text-lg font-medium">Looking back at the moments that made our English Day unforgettable.</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {GALLERY_IMAGES.map((img, idx) => (
          <FadeIn key={idx} delay={idx * 0.05}>
            <div className="group space-y-4">
              <div className="overflow-hidden rounded-[2rem] border-2 border-white shadow-sm ring-1 ring-slate-100 aspect-container">
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 aspect-[4/3] grayscale-[0.3] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-blue bg-brand-light-blue px-2 py-1 rounded inline-block mb-1">Moment</span>
                <p className="font-bold text-brand-dark-blue uppercase tracking-tight">{img.caption}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
