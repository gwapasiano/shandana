import { useEffect, useRef, useState } from 'react';
import { Award, Globe, Users, TrendingUp, Sparkles } from 'lucide-react';

const stats = [
  { icon: Award, value: '14', label: 'Grammy Awards', suffix: '+' },
  { icon: Globe, value: '200', label: 'Million Records', suffix: 'M+' },
  { icon: Users, value: '100', label: 'Million Followers', suffix: 'M+' },
  { icon: TrendingUp, value: '10', label: 'Billboard #1s', suffix: '+' },
];

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="absolute -right-40 top-1/4 w-[500px] h-[500px] bg-fuchsia-100/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -left-40 bottom-1/4 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image Side */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Decorative orb */}
              <div className="absolute -inset-6 bg-gradient-to-br from-fuchsia-100/60 via-violet-100/60 to-blue-100/60 rounded-[3rem] blur-2xl" />
              
              {/* Image frame */}
              <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden border-[3px] border-white/80 shadow-[0_25px_80px_-20px_rgba(139,92,246,0.2)] bg-gradient-to-br from-fuchsia-50 via-white to-blue-50">
                {
                  <img 
                    src="/public/2.jpg" 
                    alt="Taylor Swift Portrait" 
                    className="w-full h-full object-cover"
                  />}
                
                
                {/* Bottom gradient overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-fuchsia-500/20 to-transparent pointer-events-none" />
              </div>

              {/* Decorative ring */}
              <div className="absolute -top-6 -left-6 w-28 h-28 border-2 border-dashed border-fuchsia-200/60 rounded-full animate-[spin_20s_linear_infinite]" />
              
              {/* Decorative dot */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-br from-violet-400 to-fuchsia-400 rounded-2xl shadow-lg shadow-violet-200/50 flex items-center justify-center">
                <span className="text-white text-xs font-medium tracking-widest">TS</span>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}>
            <span className="text-[11px] tracking-[0.4em] uppercase text-fuchsia-400 font-medium block mb-4">
              The Artist
            </span>
            <h2 className="text-4xl md:text-6xl font-extralight text-slate-800 mb-10 leading-tight">
              A Story Written in <span className="italic bg-gradient-to-r from-fuchsia-500 to-blue-500 bg-clip-text text-transparent">Gold</span>
            </h2>
            <div className="space-y-6 text-slate-500 text-sm md:text-base leading-relaxed mb-12">
              <p>
                From a young girl with a guitar in Nashville to the biggest pop star on the planet,
                Taylor Swift has redefined what it means to be an artist in the modern era.
              </p>
              <p>
                Her ability to reinvent herself while staying authentically connected to her
                storytelling roots has created a cultural phenomenon that transcends music.
              </p>
              <p>
                With record-breaking tours, re-recorded albums reclaiming her masters, and an
                unbreakable bond with fans, she continues to shape the industry on her own terms.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="group p-5 rounded-2xl border border-slate-100 bg-white/50 backdrop-blur-sm hover:bg-white hover:shadow-[0_12px_40px_-12px_rgba(139,92,246,0.12)] hover:-translate-y-1 transition-all duration-500"
                    style={{ transitionDelay: `${idx * 100 + 300}ms` }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-fuchsia-100 to-violet-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-4 h-4 text-fuchsia-500" />
                    </div>
                    <div className="text-2xl md:text-3xl font-extralight text-slate-800 mb-1">
                      {stat.value}
                      <span className="text-fuchsia-400 text-base font-light">{stat.suffix}</span>
                    </div>
                    <div className="text-[10px] tracking-[0.15em] text-slate-400 uppercase font-medium">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;