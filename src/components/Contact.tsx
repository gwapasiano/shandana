import { useState } from 'react';
import { Send, Mail, MapPin, ExternalLink, Check } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-fuchsia-50 via-violet-50 to-blue-50 rounded-full blur-[120px] pointer-events-none opacity-60" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="text-[11px] tracking-[0.4em] uppercase text-violet-400 font-medium block mb-4">
            Connect
          </span>
          <h2 className="text-4xl md:text-6xl font-extralight text-slate-800">
            Get in <span className="italic bg-gradient-to-r from-fuchsia-500 to-blue-500 bg-clip-text text-transparent">Touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          <div className="lg:col-span-2 space-y-8">
            <p className="text-slate-500 text-sm leading-relaxed">
              Want to discuss the latest era, share your favorite lyrics, or just say hi?
              Drop a message and let's talk Taylor.
            </p>

            <div className="space-y-5">
              {[
                { icon: Mail, text: 'hello@swiftera.com' },
                { icon: MapPin, text: 'Nashville, Tennessee' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center group-hover:border-fuchsia-200 group-hover:shadow-md group-hover:shadow-fuchsia-100 transition-all duration-300">
                    <item.icon className="w-4 h-4 text-fuchsia-400" />
                  </div>
                  <span className="text-sm text-slate-500 group-hover:text-slate-800 transition-colors">
                    {item.text}
                  </span>
                </div>
              ))}

              <a href="https://www.taylorswift.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center group-hover:border-fuchsia-200 group-hover:shadow-md group-hover:shadow-fuchsia-100 transition-all duration-300">
                  <ExternalLink className="w-4 h-4 text-fuchsia-400" />
                </div>
                <span className="text-sm text-slate-500 group-hover:text-slate-800 transition-colors">
                  taylorswift.com
                </span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-8 bg-white/40 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-white/60 shadow-[0_8px_32px_rgba(139,92,246,0.06)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full bg-transparent border-b-2 border-slate-100 py-3 text-slate-800 text-sm focus:outline-none focus:border-fuchsia-300 transition-colors placeholder-transparent"
                  placeholder="Name"
                />
                <label className={`absolute left-0 text-[11px] tracking-[0.15em] uppercase transition-all duration-300 pointer-events-none font-medium ${focused === 'name' || formData.name ? '-top-5 text-fuchsia-400' : 'top-3 text-slate-300'}`}>
                  Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full bg-transparent border-b-2 border-slate-100 py-3 text-slate-800 text-sm focus:outline-none focus:border-fuchsia-300 transition-colors placeholder-transparent"
                  placeholder="Email"
                />
                <label className={`absolute left-0 text-[11px] tracking-[0.15em] uppercase transition-all duration-300 pointer-events-none font-medium ${focused === 'email' || formData.email ? '-top-5 text-fuchsia-400' : 'top-3 text-slate-300'}`}>
                  Email
                </label>
              </div>
            </div>

            <div className="relative">
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                required
                rows={4}
                className="w-full bg-transparent border-b-2 border-slate-100 py-3 text-slate-800 text-sm focus:outline-none focus:border-fuchsia-300 transition-colors placeholder-transparent resize-none"
                placeholder="Message"
              />
              <label className={`absolute left-0 text-[11px] tracking-[0.15em] uppercase transition-all duration-300 pointer-events-none font-medium ${focused === 'message' || formData.message ? '-top-5 text-fuchsia-400' : 'top-3 text-slate-300'}`}>
                Message
              </label>
            </div>

            <button
              type="submit"
              disabled={submitted}
              className={`group flex items-center gap-3 px-8 py-4 rounded-xl text-[11px] tracking-[0.3em] uppercase transition-all duration-500 ${submitted ? 'bg-emerald-50 text-emerald-500 border border-emerald-100' : 'bg-gradient-to-r from-fuchsia-500 to-violet-500 text-white shadow-lg shadow-fuchsia-200 hover:shadow-fuchsia-300 hover:shadow-xl hover:-translate-y-0.5'}`}
            >
              {submitted ? (
                <><Check className="w-4 h-4" /> Sent Successfully</>
              ) : (
                <>Send Message <Send className="w-3 h-3 group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;