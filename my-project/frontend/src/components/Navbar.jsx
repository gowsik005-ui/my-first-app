import { useState, useEffect } from 'react'
import { Laptop, ShoppingBag, Search, Menu, X, User, Bell, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartCount, setCartCount] = useState(3)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Categories', href: '#categories' },
    { name: 'Products', href: '#products' },
    { name: 'Offers', href: '#offers' },
    { name: 'Reviews', href: '#reviews' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-4 glass-effect shadow-lg shadow-blue-950/20' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="relative p-2 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl shadow-md shadow-blue-500/20 group-hover:scale-105 transition-all duration-300">
              <Laptop className="h-6 w-6 text-white" />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
            </div>
            <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent font-sans">
              AEROX<span className="text-blue-500 font-black">.</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white font-medium text-sm tracking-wide transition-colors duration-300 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Search Bar */}
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Search premium laptops..."
                className={`transition-all duration-300 ease-in-out px-4 py-1.5 rounded-full text-sm bg-slate-900/60 border border-slate-700/50 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:w-64 ${
                  searchOpen ? 'w-64 opacity-100' : 'w-0 opacity-0 pointer-events-none'
                }`}
              />
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className="p-2 text-gray-300 hover:text-white hover:bg-slate-800/50 rounded-full transition-all duration-300"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>

            {/* Notifications */}
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-800/50 rounded-full transition-all duration-300 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-purple-500 animate-ping"></span>
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-purple-500"></span>
            </button>

            {/* Shopping Cart */}
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-800/50 rounded-full transition-all duration-300 relative group">
              <ShoppingBag className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white border-2 border-[#0B0F19] group-hover:bg-purple-600 transition-colors duration-300 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile */}
            <button className="flex items-center space-x-2 p-1.5 hover:bg-slate-800/50 rounded-full transition-all duration-300 border border-slate-700/30">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                U
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="relative p-2 text-gray-300 hover:text-white hover:bg-slate-800/50 rounded-full transition-all" onClick={() => setCartCount(cartCount + 1)}>
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      )}

      {/* Mobile Menu Drawer */}
      <div className={`md:hidden fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#0d1424] border-l border-slate-800 p-6 transition-transform duration-300 transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex items-center justify-between mb-8">
          <span className="text-xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            Navigation
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white font-medium text-lg py-2 border-b border-slate-800/50 hover:pl-2 transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
          
          <div className="pt-6 flex flex-col space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 rounded-lg text-sm bg-slate-900 border border-slate-700 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <Search className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>

            <button className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold transition-all">
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
