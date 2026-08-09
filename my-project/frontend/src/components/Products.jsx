import { useState } from 'react'
import { Cpu, HardDrive, ShieldAlert, Star, ShoppingCart, Award, Tv } from 'lucide-react'

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'Gaming', 'Creator', 'Ultrabook', 'Business']

  const products = [
    {
      id: 1,
      name: 'Aerox G-15 Titan',
      category: 'Gaming',
      price: 2899,
      rating: 4.9,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
      tag: 'Best Seller',
      specs: {
        cpu: 'Intel Ultra 9 185H',
        gpu: 'RTX 4090 16GB',
        ram: '32GB DDR5',
        display: '16" 240Hz QHD+'
      }
    },
    {
      id: 2,
      name: 'Aerox C-16 Studio',
      category: 'Creator',
      price: 2499,
      rating: 4.8,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
      tag: 'Top Rated',
      specs: {
        cpu: 'Intel Ultra 9 185H',
        gpu: 'RTX 4070 8GB',
        ram: '64GB DDR5',
        display: '16" 120Hz 3.2K OLED'
      }
    },
    {
      id: 3,
      name: 'Aerox Air-14 Carbon',
      category: 'Ultrabook',
      price: 1399,
      rating: 4.7,
      reviews: 215,
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
      tag: 'Ultra Light',
      specs: {
        cpu: 'Intel Ultra 7 155H',
        gpu: 'Intel Arc Graphics',
        ram: '16GB LPDDR5X',
        display: '14" 90Hz 2.8K OLED'
      }
    },
    {
      id: 4,
      name: 'Aerox B-14 Secure',
      category: 'Business',
      price: 1599,
      rating: 4.6,
      reviews: 64,
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80',
      tag: 'vPro Security',
      specs: {
        cpu: 'Intel Ultra 7 165U',
        gpu: 'Intel Graphics',
        ram: '32GB LPDDR5X',
        display: '14" 60Hz WUXGA IPS'
      }
    },
    {
      id: 5,
      name: 'Aerox G-17 Apex',
      category: 'Gaming',
      price: 3499,
      rating: 5.0,
      reviews: 42,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
      tag: 'Extreme Series',
      specs: {
        cpu: 'Ryzen 9 8945HS',
        gpu: 'RTX 4090 16GB',
        ram: '64GB DDR5',
        display: '17.3" 360Hz FHD'
      }
    },
    {
      id: 6,
      name: 'Aerox C-14 Touch',
      category: 'Creator',
      price: 1899,
      rating: 4.7,
      reviews: 53,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
      tag: 'Stylus Included',
      specs: {
        cpu: 'Intel Ultra 7 155H',
        gpu: 'RTX 4060 8GB',
        ram: '32GB LPDDR5X',
        display: '14.5" 120Hz OLED Touch'
      }
    }
  ]

  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter)

  return (
    <section id="products" className="py-24 bg-[#080B11] relative">
      <div className="absolute top-1/4 right-0 w-80 h-80 ambient-pink rounded-full filter blur-[100px] pointer-events-none opacity-40"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 ambient-blue rounded-full filter blur-[100px] pointer-events-none opacity-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Elite Engineering
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
              Featured Machines
            </h3>
            <p className="text-gray-400 font-light max-w-lg">
              Compare our latest releases, custom-tuned for extreme thermal efficiency, maximum computational output, and display perfection.
            </p>
          </div>
          
          {/* Tabs Filters */}
          <div className="flex flex-wrap gap-2 bg-[#111827]/80 p-1.5 rounded-xl border border-slate-800/80 self-start md:self-end">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="glass-effect rounded-2xl overflow-hidden group flex flex-col justify-between border border-slate-800 hover:border-blue-500/40 transition-all duration-300 shadow-xl shadow-black/30"
            >
              {/* Product Image Area */}
              <div className="relative h-56 bg-slate-950 overflow-hidden flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Badge Tag */}
                <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-md text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  {product.tag}
                </div>

                {/* Rating overlay */}
                <div className="absolute bottom-4 right-4 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md border border-slate-700/50 px-2.5 py-1 rounded-lg">
                  <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-bold text-white">{product.rating}</span>
                  <span className="text-[9px] text-gray-400">({product.reviews})</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">
                    {product.category} SERIES
                  </span>
                  <h4 className="text-xl font-bold text-white font-sans group-hover:text-blue-400 transition-colors duration-300">
                    {product.name}
                  </h4>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-3">
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <Cpu className="h-4 w-4 text-blue-500 shrink-0" />
                      <span className="truncate">{product.specs.cpu}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <Award className="h-4 w-4 text-purple-500 shrink-0" />
                      <span className="truncate">{product.specs.gpu}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <HardDrive className="h-4 w-4 text-pink-500 shrink-0" />
                      <span className="truncate">{product.specs.ram}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <Tv className="h-4 w-4 text-cyan-500 shrink-0" />
                      <span className="truncate">{product.specs.display}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & Add To Cart */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Starting at</div>
                    <span className="text-2xl font-black text-white font-sans">${product.price.toLocaleString()}</span>
                  </div>
                  <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-4 py-2.5 rounded-xl transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-indigo-500/20 active:scale-95 group-hover:scale-105">
                    <ShoppingCart className="h-4 w-4" />
                    <span className="text-xs">Configure</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
