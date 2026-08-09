import { Laptop, Twitter, Github, Youtube, MessageSquare, Send, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#080B11] border-t border-slate-900 pt-20 pb-10 relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] ambient-blue rounded-full filter blur-[100px] pointer-events-none opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Newsletter Section */}
        <div className="glass-effect rounded-3xl p-8 sm:p-10 mb-16 border border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <h4 className="text-xl font-bold text-white font-sans">
              Stay Ahead of the Hardware Curve
            </h4>
            <p className="text-sm text-gray-400 font-light">
              Subscribe to get notified about new processor launches, exclusive inventory releases, and flash sales.
            </p>
          </div>
          
          <div className="lg:col-span-6">
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="w-full px-5 py-3.5 rounded-xl text-sm bg-slate-950 border border-slate-800 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-md shadow-blue-500/10 active:scale-95 whitespace-nowrap"
              >
                <span>Subscribe</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand Info Column */}
          <div className="col-span-2 md:col-span-1 space-y-6">
            <a href="#home" className="flex items-center space-x-2">
              <div className="p-1.5 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg">
                <Laptop className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                AEROX.
              </span>
            </a>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Premium computational hardware designed for creators, engineers, and gaming enthusiasts. Engineered without compromises.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all">
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">
              Laptops
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#products" className="hover:text-blue-400 transition-colors">Titan Gaming Series</a></li>
              <li><a href="#products" className="hover:text-blue-400 transition-colors">Studio Creator Series</a></li>
              <li><a href="#products" className="hover:text-blue-400 transition-colors">Carbon Ultrabooks</a></li>
              <li><a href="#products" className="hover:text-blue-400 transition-colors">Secure Business Pro</a></li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">
              Support
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Drivers & Downloads</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Product Registry</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Warranty & Care</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Customer Support</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">
              Company
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Aerox</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Retail Locations</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Hardware Press Kit</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
          <div className="flex items-center space-x-1">
            <span>© {new Date().getFullYear()} Aerox Tech Inc. Handcrafted with</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            <span>for performance.</span>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookies Settings</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
