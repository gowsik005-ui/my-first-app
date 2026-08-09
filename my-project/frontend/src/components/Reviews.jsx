import { Star, CheckCircle, Quote } from 'lucide-react'

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      role: 'Lead Designer, Pixel Studio',
      avatar: 'SJ',
      gradient: 'from-blue-500 to-indigo-600',
      rating: 5,
      content: 'The 3.2K OLED display is a revelation. Color grading is pixel-perfect and rendering high-resolution 3D models takes seconds. The thermal management is completely silent.',
      verified: true
    },
    {
      id: 2,
      name: 'David Chen',
      role: 'Staff Systems Engineer, NexaCorp',
      avatar: 'DC',
      gradient: 'from-purple-500 to-pink-600',
      rating: 5,
      content: 'Crisp keyboard travel and exceptional compiling speed. I run Docker, multiple IDE instances, and virtual environments simultaneously — the processor barely breaks a sweat.',
      verified: true
    },
    {
      id: 3,
      name: 'Marcus Vance',
      role: 'Pro Gamer, Titan Esports',
      avatar: 'MV',
      gradient: 'from-pink-500 to-rose-600',
      rating: 5,
      content: 'The thermal performance on the Titan G-17 is witchcraft. Under heavy gaming loads, the chassis remains cool and quiet. 360Hz refresh rate is incredibly fluid.',
      verified: true
    },
    {
      id: 4,
      name: 'Elena Rostova',
      role: 'Creative Director, Archon Media',
      avatar: 'ER',
      gradient: 'from-amber-500 to-orange-600',
      rating: 5,
      content: 'Sleek premium metallic chassis that matches high-end desktop aesthetics. Weighs under 1.2kg but handles complex workflows easily. Genuine 15+ hour battery life.',
      verified: true
    }
  ]

  return (
    <section id="reviews" className="py-24 bg-[#080B11] relative">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] ambient-purple rounded-full filter blur-[120px] pointer-events-none opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-400">
            Real Feedback
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
            Trusted By Elite Professionals
          </h3>
          <p className="text-gray-400 font-light max-w-xl mx-auto">
            See how developers, creators, and gamers rate their Aerox machines for speed, display precision, and durability.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="glass-effect p-8 rounded-2xl relative group hover:border-blue-500/30 transition-all duration-300 shadow-xl shadow-black/25 flex flex-col justify-between"
            >
              {/* Quote icon watermark */}
              <Quote className="absolute top-6 right-6 h-12 w-12 text-slate-800/40 pointer-events-none" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-300 font-light leading-relaxed italic relative z-10 text-sm">
                  "{review.content}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-800/60">
                <div className="flex items-center space-x-4">
                  {/* Text Avatar */}
                  <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${review.gradient} text-white flex items-center justify-center font-bold text-sm shadow-md`}>
                    {review.avatar}
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">{review.name}</h5>
                    <p className="text-xs text-slate-400">{review.role}</p>
                  </div>
                </div>

                {/* Verified Purchase Badge */}
                {review.verified && (
                  <div className="flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-[10px] font-bold text-emerald-400 tracking-wide uppercase">
                      Verified
                    </span>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
