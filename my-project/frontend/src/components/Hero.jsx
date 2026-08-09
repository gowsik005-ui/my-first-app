import { Play, ShoppingCart, Cpu, ShieldCheck, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0B0F19]">
      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 ambient-blue rounded-full filter blur-[80px] pointer-events-none opacity-60"></div>
      <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] ambient-purple rounded-full filter blur-[100px] pointer-events-none opacity-50"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(17,24,39,0)_0%,rgba(11,15,25,0.9)_80%)] pointer-events-none"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-center lg:text-left">
            {/* Tag / Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 self-center lg:self-start hover:border-blue-400/50 transition-all duration-300">
              <Zap className="h-4 w-4 text-blue-400 animate-pulse" />
              <span className="text-xs font-bold text-blue-300 tracking-wider uppercase font-sans">
                Introducing the Aerox Pro Series
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white font-sans">
              Unleash Pure
              <span className="block mt-2 bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent text-glow">
                AI Performance
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Experience the pinnacle of computational architecture. Powered by Intel® Core™ Ultra processors and NVIDIA® RTX™ 40-Series graphics. Built for creators, developers, and elite gamers.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-purple-500/30 hover:scale-105 hover:-translate-y-0.5"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Shop Pro Series</span>
              </a>
              <a
                href="#offers"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 text-gray-200 hover:text-white font-bold transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
              >
                <Play className="h-4 w-4 text-blue-400 fill-blue-400" />
                <span>Watch Product Film</span>
              </a>
            </div>

            {/* Key Specs Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-black text-white bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">2.5x</span>
                <span className="text-[11px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1 flex items-center gap-1">
                  <Cpu className="h-3 w-3 text-blue-400" /> AI Processing
                </span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-black text-white bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">18h</span>
                <span className="text-[11px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1 flex items-center gap-1">
                  <Zap className="h-3 w-3 text-purple-400" /> Battery Life
                </span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-black text-white bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">3.2k</span>
                <span className="text-[11px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1 flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" /> OLED Display
                </span>
              </div>
            </div>
          </div>

          {/* Right Image/Mockup Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            {/* Glow backdrop for image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-600 opacity-20 rounded-full filter blur-[60px] animate-pulse-slow"></div>
            
            {/* Hover floating card effect wrapper */}
            <div className="relative animate-float transition-transform duration-500 hover:rotate-1">
              <img
                src="/hero-laptop.png"
                alt="AEROX Premium Laptop"
                className="w-full max-w-[450px] lg:max-w-none h-auto object-contain rounded-2xl drop-shadow-[0_25px_50px_rgba(59,130,246,0.35)]"
                onError={(e) => {
                  // Fallback if image fails to load
                  e.target.src = 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80';
                }}
              />
              
              {/* Premium Floating Badges */}
              <div className="absolute -top-4 -left-4 glass-effect px-4 py-2.5 rounded-xl border border-white/10 flex items-center space-x-2 animate-bounce">
                <span className="flex h-3 w-3 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-bold text-white tracking-wide">RTX 4090 Active</span>
              </div>
              
              <div className="absolute -bottom-6 -right-4 glass-effect px-5 py-3 rounded-xl border border-white/10 flex items-center space-x-3 shadow-lg shadow-purple-500/10">
                <div className="p-1 bg-purple-500/20 rounded-lg">
                  <Cpu className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Processor</div>
                  <div className="text-xs font-bold text-white">Intel Ultra 9 185H</div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
