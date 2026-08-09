import { Laptop, Gamepad2, PenTool, Briefcase, ArrowRight } from 'lucide-react'

export default function Categories() {
  const categories = [
    {
      id: '01',
      title: 'Extreme Gaming',
      description: 'Engineered with elite NVIDIA RTX graphics, high-refresh screens, and liquid metal cooling systems.',
      icon: Gamepad2,
      color: 'from-pink-500 to-rose-600',
      shadow: 'shadow-pink-500/10',
      count: '12 Models',
      link: '#products'
    },
    {
      id: '02',
      title: 'Pro Creator',
      description: 'Factory-calibrated OLED displays with Delta E < 1 and massive RAM for high-end rendering.',
      icon: PenTool,
      color: 'from-purple-500 to-indigo-600',
      shadow: 'shadow-purple-500/10',
      count: '8 Models',
      link: '#products'
    },
    {
      id: '03',
      title: 'Ultra-Thin',
      description: 'Feather-light aerospace-grade alloys combined with outstanding battery efficiency for mobility.',
      icon: Laptop,
      color: 'from-blue-500 to-cyan-600',
      shadow: 'shadow-blue-500/10',
      count: '15 Models',
      link: '#products'
    },
    {
      id: '04',
      title: 'Smart Business',
      description: 'Built-in enterprise-grade TPM security, secure biometric access, and military-grade durability.',
      icon: Briefcase,
      color: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/10',
      count: '10 Models',
      link: '#products'
    }
  ]

  return (
    <section id="categories" className="py-24 bg-[#0B0F19] relative">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ambient-blue rounded-full filter blur-[120px] pointer-events-none opacity-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-400">
            Engineered For Purpose
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
            Explore Premium Categories
          </h3>
          <p className="text-gray-400 font-light max-w-xl mx-auto">
            Choose a series designed precisely to matches your professional workflow, creative requirements, or gaming ambitions.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <div
                key={category.id}
                className={`glass-effect glass-effect-hover p-8 rounded-2xl flex flex-col justify-between group shadow-lg ${category.shadow}`}
              >
                <div>
                  {/* Top Row: Icon and ID */}
                  <div className="flex justify-between items-center mb-6">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-md`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="text-3xl font-black text-slate-800 group-hover:text-slate-700 transition-colors duration-300">
                      {category.id}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300 font-sans">
                    {category.title}
                  </h4>
                  <p className="text-sm text-gray-400 font-light leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                {/* Bottom Row: Models count and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800/60">
                  <span className="text-xs font-semibold text-slate-400">
                    {category.count}
                  </span>
                  <a
                    href={category.link}
                    className="flex items-center space-x-1.5 text-sm font-semibold text-blue-400 group-hover:text-white transition-colors duration-300"
                  >
                    <span>Discover</span>
                    <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
