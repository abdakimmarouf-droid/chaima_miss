export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 p-8 md:p-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="space-y-1">
          <p className="font-black text-white uppercase tracking-widest text-sm">
            English International Day <span className="text-brand-yellow">2026</span>
          </p>
          <p className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">Learning Beyond Borders</p>
        </div>
        
        <div className="text-[10px] uppercase tracking-[0.2em] font-bold">
          Mohamed Lamine Debaghine | Teachers | 2026
        </div>

        <div className="flex gap-6 text-[10px] uppercase tracking-widest font-black">
          <a href="#" className="text-white hover:text-brand-yellow transition-colors">Resources</a>
          <a href="#" className="text-white hover:text-brand-yellow transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
