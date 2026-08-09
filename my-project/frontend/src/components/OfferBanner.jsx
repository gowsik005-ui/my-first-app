import { useState, useEffect } from 'react'
import { Sparkles, ArrowRight, Gift, Percent } from 'lucide-react'

export default function OfferBanner() {
  // Set target date to 3 days from now
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 45,
    seconds: 30
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        clearInterval(timer)
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="offers" className="py-20 bg-[#0B0F19] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full filter blur-[120px] pointer-events-none opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full filter blur-[120px] pointer-events-none opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Outer glowing border container */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-500/20 p-8 sm:p-12 lg:p-16 shadow-2xl shadow-blue-500/5">
          {/* Subtle Grid overlay inside banner */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 self-center lg:self-start">
                <Sparkles className="h-4 w-4 text-blue-400" />
                <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                  Limited Time Launch Offer
                </span>
              </div>
              
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white font-sans">
                Save Up To <span className="text-blue-500 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">$500</span> On
                <span className="block mt-2">Titan & Studio Series</span>
              </h3>
              
              <p className="text-base text-gray-300 font-light max-w-xl mx-auto lg:mx-0">
                Purchase any Aerox laptop today and receive a complimentary premium tech toolkit including a matching leather sleeve and high-precision wireless mouse.
              </p>

              {/* Perks List */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4 text-xs font-semibold text-gray-400">
                <div className="flex items-center space-x-2">
                  <Percent className="h-4 w-4 text-blue-400" />
                  <span>0% Interest EMI Plans</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Gift className="h-4 w-4 text-purple-400" />
                  <span>Free Gear Pack ($149 value)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-4 w-4 text-pink-400" />
                  <span>3-Year Extended Warranty</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <a
                  href="#products"
                  className="inline-flex items-center space-x-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold transition-all duration-300 shadow-lg shadow-blue-500/20 hover:scale-105 hover:-translate-y-0.5"
                >
                  <span>Claim Launch Offer</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Countdown Area */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                Offer Expiring In
              </span>

              {/* Countdown clock columns */}
              <div className="grid grid-cols-4 gap-4 sm:gap-6 text-center">
                
                {/* Days */}
                <div className="flex flex-col items-center">
                  <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-[#0B0F19] border border-slate-800 flex items-center justify-center text-2xl sm:text-3xl font-black text-blue-400 shadow-md">
                    {String(timeLeft.days).padStart(2, '0')}
                  </div>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold mt-2 tracking-wider">Days</span>
                </div>

                {/* Hours */}
                <div className="flex flex-col items-center">
                  <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-[#0B0F19] border border-slate-800 flex items-center justify-center text-2xl sm:text-3xl font-black text-white shadow-md">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold mt-2 tracking-wider">Hours</span>
                </div>

                {/* Minutes */}
                <div className="flex flex-col items-center">
                  <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-[#0B0F19] border border-slate-800 flex items-center justify-center text-2xl sm:text-3xl font-black text-white shadow-md">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold mt-2 tracking-wider">Mins</span>
                </div>

                {/* Seconds */}
                <div className="flex flex-col items-center">
                  <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-[#0B0F19] border border-slate-800 flex items-center justify-center text-2xl sm:text-3xl font-black text-purple-400 shadow-md">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold mt-2 tracking-wider text-purple-400 animate-pulse">Secs</span>
                </div>
                
              </div>

              {/* Bottom tag */}
              <div className="mt-8 text-center text-xs text-slate-500 flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                <span>Active deal. Stock limited to 50 items.</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
