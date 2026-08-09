export default function Brands() {
  const brands = [
    { name: 'ASUS', logo: 'ASUS', style: 'hover:text-blue-500 hover:scale-105' },
    { name: 'DELL', logo: 'DELL', style: 'hover:text-sky-400 hover:scale-105' },
    { name: 'HP', logo: 'HP', style: 'hover:text-indigo-400 hover:scale-105' },
    { name: 'APPLE', logo: 'APPLE', style: 'hover:text-white hover:scale-105' },
    { name: 'RAZER', logo: 'RAZER', style: 'hover:text-emerald-500 hover:scale-105' },
    { name: 'LENOVO', logo: 'LENOVO', style: 'hover:text-red-500 hover:scale-105' },
    { name: 'MSI', logo: 'MSI', style: 'hover:text-red-600 hover:scale-105' },
    { name: 'GIGABYTE', logo: 'GIGABYTE', style: 'hover:text-orange-500 hover:scale-105' }
  ]

  return (
    <section className="py-12 bg-[#0B0F19] border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-8">
          Authorized Retailer & Service Partner For Top Brands
        </p>

        {/* Brands Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center justify-items-center">
          {brands.map((brand, idx) => (
            <div
              key={idx}
              className={`text-slate-500 font-black text-xl sm:text-2xl tracking-widest select-none cursor-default transition-all duration-300 ${brand.style}`}
            >
              {brand.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
