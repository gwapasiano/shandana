import { useEffect, useRef } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current || !orbsRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      heroRef.current.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
      orbsRef.current.style.transform = `translate(${-x}px, ${-y}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToFeatures = () => {
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-fuchsia-50/30 to-white" />
      
      <div ref={orbsRef} className="absolute inset-0 transition-transform duration-100 ease-out pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-[500px] h-[500px] bg-fuchsia-200/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-[600px] h-[600px] bg-blue-200/30 rounded-full blur-[140px] animate-pulse delay-700" />
        <div className="absolute top-[40%] left-[50%] w-[400px] h-[400px] bg-violet-200/25 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Side */}
          <div ref={heroRef} className="relative z-10 text-center lg:text-left transition-transform duration-200 ease-out">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-8 opacity-0 animate-[fadeIn_1s_ease-out_0.3s_forwards]">
              <Sparkles className="w-4 h-4 text-fuchsia-400" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-slate-400 font-medium">
                The Eras Experience
              </span>
              <Sparkles className="w-4 h-4 text-violet-400" />
            </div>

            <h1 className="text-6xl md:text-8xl font-extralight tracking-tight mb-8 opacity-0 animate-[fadeIn_1s_ease-out_0.6s_forwards]">
              <span className="block text-slate-800">Taylor</span>
              <span className="block bg-gradient-to-r from-fuchsia-500 via-violet-500 to-blue-500 bg-clip-text text-transparent font-light italic mt-2">
                Swift
              </span>
            </h1>

            <p className="max-w-md mx-auto lg:mx-0 text-slate-500 text-sm md:text-base leading-relaxed tracking-wide mb-14 opacity-0 animate-[fadeIn_1s_ease-out_0.9s_forwards]">
              From country roots to pop domination. A journey through the eras that defined a generation,
              wrapped in pink, purple, and blue.
            </p>

            <button
              onClick={scrollToFeatures}
              className="group relative px-10 py-4 bg-white/60 backdrop-blur-md border border-white/60 shadow-[0_8px_32px_rgba(139,92,246,0.12)] text-xs tracking-[0.3em] uppercase text-slate-600 hover:text-white hover:shadow-[0_8px_32px_rgba(236,72,153,0.25)] transition-all duration-500 opacity-0 animate-[fadeIn_1s_ease-out_1.2s_forwards] overflow-hidden rounded-full"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-500">Explore Eras</span>
              <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            </button>
          </div>

          {/* Image Side */}
          <div className="hidden lg:flex justify-center items-center relative opacity-0 animate-[fadeIn_1.2s_ease-out_0.8s_forwards]">
            <div className="relative w-[420px] h-[540px]">
              {/* Glow blob behind */}
              <div className="absolute -inset-4 bg-gradient-to-br from-fuchsia-200/50 via-violet-200/50 to-blue-200/50 rounded-[3rem] blur-2xl scale-95 animate-pulse" />
              
              {/* Main image container */}
              <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden border-[3px] border-white/80 shadow-[0_25px_80px_-20px_rgba(139,92,246,0.25)] bg-gradient-to-br from-fuchsia-100 via-violet-50 to-blue-100 group">
                {
                  <img 
                    src="/public/1p.jpg" 
                    alt="Taylor Swift" 
                    className="w-full h-full object-cover"
                  />
                }
                
                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-500/10 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-4 -left-8 bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-[0_12px_40px_-12px_rgba(139,92,246,0.2)] border border-white/60 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl font-extralight bg-gradient-to-r from-fuchsia-500 to-violet-500 bg-clip-text text-transparent">14</div>
                <div className="text-[10px] tracking-[0.2em] text-slate-400 uppercase font-medium mt-1">Grammy Wins</div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-fuchsia-500 to-violet-500 rounded-2xl p-4 shadow-lg shadow-fuchsia-200/50 hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToFeatures}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-slate-300 hover:text-fuchsia-400 transition-colors duration-300 animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Hero;