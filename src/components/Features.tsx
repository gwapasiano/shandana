import { useEffect, useRef, useState } from 'react';
import {
  Music,
  Sparkles,
  Crown,
  Flame,
  Anchor,
  Leaf,
  TreePine,
  Cloud,
  Moon,
  Feather,
  Heart,
  Star,
  Disc3,
  Mic2,
  Zap,
  Clock,
  CloudRain,
  Sun,
  Wind,
  Snowflake,
  Droplets,
  Gem,
  ScrollText,
  Type,
  Quote,
} from 'lucide-react';

const eras = [
  {
    title: 'Debut',
    year: '2006',
    color: '#10b981',
    bg: 'from-emerald-50 via-teal-50 to-green-50',
    border: 'border-emerald-200/60',
    hoverBorder: 'group-hover:border-emerald-400',
    accent: 'bg-emerald-400',
    text: 'text-emerald-700',
    icon: Music,
    secondaryIcon: Leaf,
    pattern: 'radial-gradient(circle at 20% 80%, rgba(16,185,129,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(20,184,166,0.06) 0%, transparent 50%)',
    decor: (
      <>
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full border-2 border-emerald-200/40 flex items-center justify-center">
          <Leaf className="w-3.5 h-3.5 text-emerald-400" />
        </div>
        <div className="absolute bottom-8 left-4 text-[10px] font-serif italic text-emerald-600/40 rotate-[-8deg]">Tim McGraw</div>
      </>
    ),
    description: 'Country roots, curly hair, and the very beginning of a legend.',
  },
  {
    title: 'Fearless',
    year: '2008',
    color: '#f59e0b',
    bg: 'from-amber-50 via-yellow-50 to-orange-50',
    border: 'border-amber-200/60',
    hoverBorder: 'group-hover:border-amber-400',
    accent: 'bg-amber-400',
    text: 'text-amber-700',
    icon: Sparkles,
    secondaryIcon: Star,
    pattern: 'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.1) 0%, transparent 60%)',
    decor: (
      <>
        <div className="absolute top-4 right-8 w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        <div className="absolute top-8 right-4 w-1 h-1 rounded-full bg-amber-300 animate-pulse delay-100" />
        <div className="absolute top-6 right-12 w-1 h-1 rounded-full bg-amber-500 animate-pulse delay-200" />
        <div className="absolute bottom-6 right-6 text-[10px] font-serif italic text-amber-600/40 rotate-[5deg]">Romeo & Juliet</div>
      </>
    ),
    description: 'Gold dresses, fairy tales, and fearless love stories.',
  },
  {
    title: 'Speak Now',
    year: '2010',
    color: '#8b5cf6',
    bg: 'from-violet-50 via-purple-50 to-fuchsia-50',
    border: 'border-violet-200/60',
    hoverBorder: 'group-hover:border-violet-400',
    accent: 'bg-violet-400',
    text: 'text-violet-700',
    icon: Crown,
    secondaryIcon: ScrollText,
    pattern: 'radial-gradient(circle at 30% 70%, rgba(139,92,246,0.1) 0%, transparent 50%)',
    decor: (
      <>
        <div className="absolute top-3 right-3 w-10 h-10 rounded-full border border-violet-200/50 flex items-center justify-center rotate-12">
          <ScrollText className="w-4 h-4 text-violet-400" />
        </div>
        <div className="absolute bottom-8 left-5 text-[10px] font-serif italic text-violet-600/40 rotate-[-5deg]">Dear John</div>
      </>
    ),
    description: 'A storybook written entirely in purple ink.',
  },
  {
    title: 'Red',
    year: '2012',
    color: '#ef4444',
    bg: 'from-red-50 via-rose-50 to-orange-50',
    border: 'border-red-200/60',
    hoverBorder: 'group-hover:border-red-400',
    accent: 'bg-red-400',
    text: 'text-red-700',
    icon: Flame,
    secondaryIcon: Heart,
    pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(239,68,68,0.03) 10px, rgba(239,68,68,0.03) 20px)',
    decor: (
      <>
        <div className="absolute top-4 right-4 flex gap-1">
          <div className="w-6 h-8 bg-red-100/60 border border-red-200/40 rounded-sm shadow-sm" />
          <div className="w-6 h-8 bg-red-50/40 border border-red-200/30 rounded-sm shadow-sm rotate-6 translate-y-1" />
        </div>
        <div className="absolute bottom-8 left-4 text-[10px] font-mono text-red-600/40 rotate-[-3deg]">ALL TOO WELL</div>
      </>
    ),
    description: 'Autumn leaves, red scarves, and the iconic polaroid era.',
  },
  {
    title: '1989',
    year: '2014',
    color: '#0ea5e9',
    bg: 'from-sky-50 via-blue-50 to-cyan-50',
    border: 'border-sky-200/60',
    hoverBorder: 'group-hover:border-sky-400',
    accent: 'bg-sky-400',
    text: 'text-sky-700',
    icon: Anchor,
    secondaryIcon: Disc3,
    pattern: 'radial-gradient(circle at 80% 80%, rgba(14,165,233,0.08) 0%, transparent 50%)',
    decor: (
      <>
        <div className="absolute top-3 right-3 flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-sky-300/60" />
          <div className="w-2 h-2 rounded-full bg-sky-400/60" />
          <div className="w-2 h-2 rounded-full bg-sky-300/60" />
        </div>
        <div className="absolute bottom-6 right-6 w-8 h-8 border-2 border-dashed border-sky-300/40 rounded-full" />
        <div className="absolute bottom-8 left-4 text-[10px] font-mono tracking-wider text-sky-600/40">N Y C</div>
      </>
    ),
    description: 'Seagulls, polaroids, and the official pop transformation.',
  },
  {
    title: 'Reputation',
    year: '2017',
    color: '#1e293b',
    bg: 'from-slate-100 via-gray-50 to-zinc-100',
    border: 'border-slate-300/60',
    hoverBorder: 'group-hover:border-slate-500',
    accent: 'bg-slate-700',
    text: 'text-slate-700',
    icon: Zap,
    secondaryIcon: Wind,
    pattern: 'repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(30,41,59,0.04) 20px, rgba(30,41,59,0.04) 21px)',
    decor: (
      <>
        <div className="absolute top-4 right-4 font-mono text-[9px] text-slate-400/40 leading-tight text-right">
          <div>OLD TAYLOR</div>
          <div>CAN'T COME</div>
          <div>TO THE PHONE</div>
        </div>
        <div className="absolute bottom-8 left-4 text-[10px] font-black tracking-[0.2em] text-slate-500/30">SNAKE</div>
      </>
    ),
    description: 'Newspaper print, snakes, and rising from the ashes.',
  },
  {
    title: 'Lover',
    year: '2019',
    color: '#ec4899',
    bg: 'from-pink-50 via-rose-50 to-blue-50',
    border: 'border-pink-200/60',
    hoverBorder: 'group-hover:border-pink-400',
    accent: 'bg-pink-400',
    text: 'text-pink-700',
    icon: Cloud,
    secondaryIcon: Heart,
    pattern: 'radial-gradient(circle at 20% 20%, rgba(236,72,153,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(59,130,246,0.06) 0%, transparent 50%)',
    decor: (
      <>
        <div className="absolute top-6 right-6 flex gap-2">
          <Heart className="w-3 h-3 text-pink-300/60 fill-pink-300/60" />
          <Heart className="w-4 h-4 text-pink-400/60 fill-pink-400/60 -translate-y-1" />
        </div>
        <div className="absolute bottom-8 left-4 text-[10px] font-serif italic text-pink-600/40 rotate-[-4deg]">Cruel Summer</div>
      </>
    ),
    description: 'Pastel skies, heart-shaped sunglasses, and cotton candy dreams.',
  },
  {
    title: 'Folklore',
    year: '2020',
    color: '#64748b',
    bg: 'from-slate-100 via-stone-50 to-gray-50',
    border: 'border-slate-200/60',
    hoverBorder: 'group-hover:border-slate-400',
    accent: 'bg-slate-500',
    text: 'text-slate-600',
    icon: TreePine,
    secondaryIcon: Snowflake,
    pattern: 'radial-gradient(circle at 50% 100%, rgba(100,116,139,0.08) 0%, transparent 50%)',
    decor: (
      <>
        <div className="absolute top-4 right-4 w-12 h-12 border border-slate-300/30 rounded-lg rotate-12" />
        <div className="absolute bottom-8 left-4 text-[10px] font-serif italic text-slate-500/40 rotate-[-6deg]">Cardigan</div>
      </>
    ),
    description: 'Misty forests, cardigans, and cottagecore storytelling.',
  },
  {
    title: 'Evermore',
    year: '2020',
    color: '#d97706',
    bg: 'from-amber-50 via-orange-50 to-stone-50',
    border: 'border-amber-200/60',
    hoverBorder: 'group-hover:border-amber-500',
    accent: 'bg-amber-600',
    text: 'text-amber-800',
    icon: TreePine,
    secondaryIcon: Droplets,
    pattern: 'radial-gradient(circle at 70% 30%, rgba(217,119,6,0.08) 0%, transparent 50%)',
    decor: (
      <>
        <div className="absolute top-5 right-5 flex flex-col items-center gap-0.5 opacity-40">
          <div className="w-px h-4 bg-amber-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
        </div>
        <div className="absolute bottom-8 left-4 text-[10px] font-serif italic text-amber-700/40 rotate-[-3deg]">Willow</div>
      </>
    ),
    description: 'Autumn warmth, willow trees, and the sister chapter.',
  },
  {
    title: 'Midnights',
    year: '2022',
    color: '#4f46e5',
    bg: 'from-indigo-50 via-violet-50 to-slate-100',
    border: 'border-indigo-200/60',
    hoverBorder: 'group-hover:border-indigo-400',
    accent: 'bg-indigo-500',
    text: 'text-indigo-700',
    icon: Moon,
    secondaryIcon: Star,
    pattern: 'radial-gradient(circle at 50% 50%, rgba(79,70,229,0.1) 0%, transparent 60%)',
    decor: (
      <>
        <div className="absolute top-4 right-8 w-1 h-1 rounded-full bg-indigo-400 animate-pulse" />
        <div className="absolute top-8 right-12 w-0.5 h-0.5 rounded-full bg-violet-400 animate-pulse delay-300" />
        <div className="absolute top-6 right-4 w-1 h-1 rounded-full bg-indigo-300 animate-pulse delay-700" />
        <div className="absolute bottom-6 right-6">
          <Clock className="w-5 h-5 text-indigo-300/40" />
        </div>
        <div className="absolute bottom-8 left-4 text-[10px] font-mono tracking-widest text-indigo-600/40">3 AM</div>
      </>
    ),
    description: 'Velvet nights, starry skies, and 13 sleepless stories.',
  },
  {
    title: 'TTPD',
    year: '2024',
    color: '#1c1917',
    bg: 'from-stone-100 via-neutral-50 to-gray-100',
    border: 'border-stone-300/60',
    hoverBorder: 'group-hover:border-stone-500',
    accent: 'bg-stone-800',
    text: 'text-stone-700',
    icon: Type,
    secondaryIcon: Feather,
    pattern: 'repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(28,25,23,0.03) 15px, rgba(28,25,23,0.03) 16px)',
    decor: (
      <>
        <div className="absolute top-4 right-4 font-serif text-[10px] text-stone-400/40 leading-relaxed text-right">
          <span className="block">&ldquo;I love you,</span>
          <span className="block">it&rsquo;s ruining</span>
          <span className="block">my life&rdquo;</span>
        </div>
        <div className="absolute bottom-8 left-4 text-[10px] font-mono tracking-widest text-stone-500/40">POET</div>
      </>
    ),
    description: 'Typewriter poetry, gothic romance, and tortured prose.',
  },
];

const Features = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) setVisibleCards((prev) => new Set(prev).add(idx));
        });
      },
      { threshold: 0.1 }
    );
    cardRefs.current.forEach((ref) => ref && observer.observe(ref));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="py-32 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-fuchsia-200 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-[11px] tracking-[0.4em] uppercase text-fuchsia-400 font-medium block mb-4">
            Discography
          </span>
          <h2 className="text-4xl md:text-6xl font-extralight text-slate-800 mb-6">
            The <span className="italic bg-gradient-to-r from-fuchsia-500 to-violet-500 bg-clip-text text-transparent">Eras</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-fuchsia-300 to-violet-300 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {eras.map((era, idx) => {
            const Icon = era.icon;
            const isVisible = visibleCards.has(idx);
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={era.title}
                data-index={idx}
                ref={(el) => { cardRefs.current[idx] = el; }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative rounded-3xl border ${era.border} ${era.hoverBorder} bg-gradient-to-br ${era.bg} backdrop-blur-sm hover:shadow-[0_20px_60px_-15px_rgba(139,92,246,0.12)] hover:-translate-y-2 transition-all duration-700 cursor-pointer overflow-hidden min-h-[280px] flex flex-col ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ 
                  transitionDelay: `${idx * 80}ms`,
                  backgroundImage: era.pattern,
                }}
              >
                {/* Top accent bar */}
                <div className={`h-1 w-full ${era.accent} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 flex-1 flex flex-col p-6">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/80 shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:shadow-md transition-all duration-500`}>
                      <Icon className="w-5 h-5" style={{ color: era.color }} />
                    </div>
                    
                    <span className={`text-[10px] tracking-[0.2em] font-semibold uppercase px-3 py-1.5 rounded-full bg-white/60 border border-white/60 ${era.text}`}>
                      {era.year}
                    </span>
                  </div>

                  {/* Title with era-specific styling */}
                  <h3 className={`text-2xl font-light text-slate-800 mb-2 group-hover:tracking-wider transition-all duration-500 ${idx === 5 ? 'font-mono tracking-tight' : ''} ${idx === 10 ? 'font-serif italic' : ''}`}>
                    {era.title}
                  </h3>

                  {/* Decorative elements */}
                  {era.decor}

                  {/* Description */}
                  <p className="text-[13px] text-slate-500 leading-relaxed mt-auto pt-4">
                    {era.description}
                  </p>

                  {/* Bottom era indicator */}
                  <div className="mt-4 flex items-center gap-2">
                    <div className={`h-1.5 rounded-full transition-all duration-500 ${era.accent} opacity-40 group-hover:opacity-100`} style={{ width: isHovered ? '3rem' : '1.5rem' }} />
                    <era.secondaryIcon className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-400 transition-colors" />
                  </div>
                </div>

                {/* Hover glow effect */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${era.bg} opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;