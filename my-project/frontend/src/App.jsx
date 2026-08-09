import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Brands from './components/Brands'
import Categories from './components/Categories'
import Products from './components/Products'
import OfferBanner from './components/OfferBanner'
import Reviews from './components/Reviews'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0B0F19] text-gray-100 overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] max-w-[800px] bg-blue-900/10 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[30vh] left-0 w-[40vw] h-[40vw] max-w-[600px] bg-purple-900/10 rounded-full filter blur-[120px] pointer-events-none"></div>
      
      {/* Layout wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <Hero />
          
          {/* Partner Brands Grid */}
          <Brands />
          
          {/* Laptops Categories Grid */}
          <Categories />
          
          {/* Laptop Catalog Filter Grid */}
          <Products />
          
          {/* Flash Limited Launch Banner */}
          <OfferBanner />
          
          {/* Professional Testimonials */}
          <Reviews />
        </main>
        
        <Footer />
      </div>
    </div>
  )
}
