import { useState } from 'react'

const FLAVOURS = [
  {
    id: 'vanilla',
    name: 'Classic Vanilla Bean',
    desc: 'Soft sponge baked with Madagascar vanilla & smooth cream',
    price: 25.0,
    image: '/cakes%20picture/classic%20vannila%20cake.jpg',
  },
  {
    id: 'choc-fudge',
    name: 'Belgian Chocolate Fudge',
    desc: 'Rich dark chocolate layers with silky ganache frosting',
    price: 30.0,
    image: '/cakes%20picture/chocolate%20fudge%20cake.jpg',
  },
  {
    id: 'red-velvet',
    name: 'Royal Red Velvet',
    desc: 'Velvety crimson sponge with tang cream cheese icing',
    price: 32.0,
    image: '/cakes%20picture/red%20velvet%20cake.webp',
  },
  {
    id: 'strawberry',
    name: 'Fresh Strawberry Shortcake',
    desc: 'Light sponge layered with real strawberries & whipped cream',
    price: 28.0,
    image: '/cakes%20picture/straberry%20shortcake',
  },
  {
    id: 'pistachio',
    name: 'Pistachio Delight',
    desc: 'Roasted pistachio sponge infused with cardamom cream',
    price: 34.0,
    image: '/cakes%20picture/pistachio%20delight',
  },
  {
    id: 'salted-caramel',
    name: 'Salted Caramel Crunch',
    desc: 'Butterscotch cake with sea-salt caramel glaze & praline',
    price: 31.0,
    image: '/cakes%20picture/salted%20caramel',
  },
  {
    id: 'lemon',
    name: 'Zesty Lemon Drizzle',
    desc: 'Refreshing citrus sponge soaked in sweet lemon syrup',
    price: 26.0,
    image: '/cakes%20picture/lemon%20drizzle%20cake',
  },
  {
    id: 'tiramisu',
    name: 'Espresso Tiramisu',
    desc: 'Coffee-soaked sponge layers with mascarpone & cocoa dust',
    price: 33.0,
    image: '/cakes%20picture/tiramisu%20cake',
  },
]

const THEMES = [
  {
    id: 'birthday',
    name: 'Birthday Party',
    desc: 'Vibrant sprinkles, festive banners & celebration toppers',
    extra: 0,
    badge: '🎉 Most Popular',
    image: '/cakes%20picture/candyland%20theme%20cake',
  },
  {
    id: 'wedding',
    name: 'Wedding & Elegance',
    desc: 'Sophisticated pearl accents, white lace & delicate sugar florals',
    extra: 15.0,
    badge: '💍 Elegant',
    image: '/cakes%20picture/anniversary%20theme%20cake',
  },
  {
    id: 'anniversary',
    name: 'Anniversary Romance',
    desc: 'Heart motif, gold leaf gilding & rose buttercream roses',
    extra: 10.0,
    badge: '💖 Romantic',
    image: '/cakes%20picture/anniversary%20theme%20cake',
  },
  {
    id: 'cartoon',
    name: 'Cartoon & Fantasy',
    desc: 'Playful characters, colourful fondant shapes & magic themes',
    extra: 12.0,
    badge: '🎨 Kids Favourite',
    image: '/cakes%20picture/cartoon%20theme%20cake',
  },
  {
    id: 'doctor',
    name: 'Medical & Doctor Theme',
    desc: 'Stethoscope & medical coat fondant details for healthcare heroes',
    extra: 12.0,
    badge: '🩺 Special',
    image: '/cakes%20picture/doctor%20theme%20cake',
  },
  {
    id: 'car',
    name: 'Automotive & Racing',
    desc: 'Sleek sports car fondant toppers & race flag patterns',
    extra: 12.0,
    badge: '🏎️ Cool',
    image: '/cakes%20picture/car%20theme%20cakes',
  },
  {
    id: 'photo',
    name: 'Custom Edible Photo Cake',
    desc: 'High-definition edible print of your favourite memory photo',
    extra: 8.0,
    badge: '📸 Personalised',
    image: '/cakes%20picture/photo%20theme%20cakes',
  },
  {
    id: 'minimalist',
    name: 'Modern Minimalist',
    desc: 'Clean smooth buttercream palette with elegant typography',
    extra: 5.0,
    badge: '✦ Chic',
    image: '/cakes%20picture/baker%20theme%20cake',
  },
]

const WEIGHT_OPTIONS = [
  { kg: 0.5, label: '0.5 kg', serves: '3–4 guests', mult: 0.75 },
  { kg: 1.0, label: '1.0 kg', serves: '6–8 guests', mult: 1.0 },
  { kg: 1.5, label: '1.5 kg', serves: '10–12 guests', mult: 1.4 },
  { kg: 2.0, label: '2.0 kg', serves: '14–16 guests', mult: 1.8 },
  { kg: 3.0, label: '3.0 kg', serves: '20–25 guests', mult: 2.6 },
  { kg: 5.0, label: '5.0 kg', serves: '35–40 guests', mult: 4.2 },
]

const CANDLE_TYPES = [
  { id: 'standard', name: 'Classic Wax Candles', price: 0.2 },
  { id: 'gold-numbers', name: 'Gold Metallic Number Candles', price: 2.5 },
  { id: 'sparkler', name: 'Magic Fountain Sparkler', price: 4.0 },
  { id: 'led', name: 'Glow LED Party Candles', price: 5.0 },
]

const PIPING_STYLES = [
  { id: 'choc', name: 'Dark Chocolate Ganache', color: '#3b2318' },
  { id: 'white', name: 'Vanilla Buttercream', color: '#f7f4ee' },
  { id: 'rose', name: 'Rose Pink Cream', color: '#e7775d' },
  { id: 'gold', name: 'Edible Gold Foil Piping', color: '#d4af37' },
]

const TIER_OPTIONS = [
  { id: 1, name: 'Single Tier (Standard)', extra: 0 },
  { id: 2, name: 'Double Tier (Grand)', extra: 20.0 },
  { id: 3, name: 'Triple Tier (Royal)', extra: 45.0 },
]

const EXTRA_TOPPINGS = [
  { id: 'berries', name: 'Fresh Organic Berries', price: 4.5 },
  { id: 'macarons', name: 'French Almond Macarons (4 pcs)', price: 6.0 },
  { id: 'glitter', name: 'Edible Gold Glitter Dust', price: 3.0 },
]

export default function CustomCakePage({ onAddToCart, onNavigate }) {
  const [selectedFlavour, setSelectedFlavour] = useState(FLAVOURS[0])
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0])
  const [selectedWeight, setSelectedWeight] = useState(WEIGHT_OPTIONS[1])
  const [selectedTier, setSelectedTier] = useState(TIER_OPTIONS[0])
  const [candleCount, setCandleCount] = useState(5)
  const [selectedCandleType, setSelectedCandleType] = useState(CANDLE_TYPES[0])
  const [customMessage, setCustomMessage] = useState('Happy Birthday!')
  const [selectedPiping, setSelectedPiping] = useState(PIPING_STYLES[0])
  const [isEggless, setIsEggless] = useState(false)
  const [selectedToppings, setSelectedToppings] = useState(['berries'])

  // Toggle toppings
  const toggleTopping = (id) => {
    setSelectedToppings((curr) => (curr.includes(id) ? curr.filter((t) => t !== id) : [...curr, id]))
  }

  // Price Calculation Math
  const basePrice = selectedFlavour.price
  const themePrice = selectedTheme.extra
  const cakeSubtotal = (basePrice + themePrice) * selectedWeight.mult
  const tierPrice = selectedTier.extra
  const candlesTotal = candleCount * selectedCandleType.price
  const egglessExtra = isEggless ? 3.0 : 0
  const toppingsTotal = selectedToppings.reduce((sum, topId) => {
    const item = EXTRA_TOPPINGS.find((t) => t.id === topId)
    return sum + (item ? item.price : 0)
  }, 0)

  const estimatedTotal = cakeSubtotal + tierPrice + candlesTotal + egglessExtra + toppingsTotal

  // Submit Handler
  const handleAddToCart = () => {
    const customCakeItem = {
      id: `custom-${Date.now()}`,
      name: `${selectedWeight.label} Custom ${selectedFlavour.name}`,
      category: 'Custom Cake',
      price: estimatedTotal,
      desc: `Theme: ${selectedTheme.name} | Message: "${customMessage || 'None'}" | Candles: ${candleCount}x (${selectedCandleType.name}) | Tiers: ${selectedTier.name}${isEggless ? ' | Eggless' : ''}`,
      image: selectedTheme.image || selectedFlavour.image,
      stock: 99,
    }

    onAddToCart(customCakeItem)
    onNavigate('/cart')
  }

  return (
    <section className="bg-white/90 backdrop-blur-md border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <span className="bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          ✦ Design Your Dream Cake
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Custom Cake Builder</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Craft a unique cake tailored to your exact taste, weight, theme, and custom inscription. Live preview updates as you design!
        </p>
      </div>

      {/* Main Builder Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Flavour Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <span>Select Cake Flavour</span>
              </h3>
              <span className="text-xs text-rose-500 font-bold">Selected: {selectedFlavour.name}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FLAVOURS.map((flavour) => {
                const isSelected = selectedFlavour.id === flavour.id
                return (
                  <button
                    type="button"
                    key={flavour.id}
                    onClick={() => setSelectedFlavour(flavour)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/50 shadow-sm ring-2 ring-rose-400/20'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <img
                      src={flavour.image}
                      alt={flavour.name}
                      className="w-14 h-14 rounded-xl object-cover bg-amber-50 border border-stone-100 flex-shrink-0"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-xs font-bold text-stone-900 truncate">{flavour.name}</h4>
                        <span className="text-xs font-bold text-stone-700">${flavour.price.toFixed(0)}</span>
                      </div>
                      <p className="text-stone-500 text-[11px] leading-snug line-clamp-2">{flavour.desc}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 2: Theme Selection */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <span>Select Theme & Design</span>
              </h3>
              <span className="text-xs text-rose-500 font-bold">{selectedTheme.name}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {THEMES.map((theme) => {
                const isSelected = selectedTheme.id === theme.id
                return (
                  <button
                    type="button"
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme)}
                    className={`p-3 rounded-2xl border text-center transition-all flex flex-col justify-between items-center h-full ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-400/20 shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <span className="text-2xl mb-1">{theme.badge.split(' ')[0]}</span>
                    <span className="font-serif text-xs font-bold text-stone-900 block mb-0.5">{theme.name}</span>
                    <span className="text-[10px] text-stone-400 font-semibold">
                      {theme.extra > 0 ? `+$${theme.extra.toFixed(0)} theme` : 'Included'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 3: Weight & Tiers */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <span>Weight (Kilos) & Tiers</span>
              </h3>
              <span className="text-xs font-bold text-stone-700 bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full">
                Serves {selectedWeight.serves}
              </span>
            </div>

            {/* Weight Options Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {WEIGHT_OPTIONS.map((w) => {
                const isSelected = selectedWeight.kg === w.kg
                return (
                  <button
                    type="button"
                    key={w.kg}
                    onClick={() => setSelectedWeight(w)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-stone-900 bg-stone-900 text-white shadow-md'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <strong className="block text-xs font-bold">{w.label}</strong>
                    <span className="text-[9px] opacity-80 block">{w.serves.split(' ')[0]}</span>
                  </button>
                )
              })}
            </div>

            {/* Tiers Option */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {TIER_OPTIONS.map((tier) => {
                const isSelected = selectedTier.id === tier.id
                return (
                  <button
                    type="button"
                    key={tier.id}
                    onClick={() => setSelectedTier(tier)}
                    className={`p-3 rounded-xl border text-left transition-all text-xs font-semibold ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/50 text-rose-900'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <div>{tier.name}</div>
                    <span className="text-[10px] text-stone-400">
                      {tier.extra > 0 ? `+$${tier.extra.toFixed(0)}` : 'Standard'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 4: Custom Message & Piping */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
                  4
                </span>
                <span>Custom Message & Piping</span>
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  Message Written on Cake (Max 40 chars)
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="e.g. Happy 25th Birthday Sarah! 🎉"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Piping Icing Style</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PIPING_STYLES.map((style) => (
                    <button
                      type="button"
                      key={style.id}
                      onClick={() => setSelectedPiping(style)}
                      className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                        selectedPiping.id === style.id
                          ? 'border-stone-900 bg-stone-100 shadow-sm'
                          : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-stone-300 shadow-inner"
                        style={{ backgroundColor: style.color }}
                      />
                      <span className="truncate">{style.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Step 5: Candles & Add-ons */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
                  5
                </span>
                <span>Candles & Dietary Preferences</span>
              </h3>
            </div>

            {/* Candle Controls */}
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold text-stone-800">Celebration Candles</h4>
                  <p className="text-[11px] text-stone-500">Pick candle count and style</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-stone-300 rounded-xl bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setCandleCount((c) => Math.max(0, c - 1))}
                      className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 font-bold"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{candleCount}</span>
                    <button
                      type="button"
                      onClick={() => setCandleCount((c) => Math.min(99, c + 1))}
                      className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs font-semibold text-stone-600">candles</span>
                </div>
              </div>

              {/* Candle type */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200/60">
                {CANDLE_TYPES.map((cType) => (
                  <button
                    type="button"
                    key={cType.id}
                    onClick={() => setSelectedCandleType(cType)}
                    className={`p-2 rounded-xl border text-[11px] font-semibold text-left transition-all ${
                      selectedCandleType.id === cType.id
                        ? 'border-rose-500 bg-rose-50 text-rose-900'
                        : 'border-stone-200 text-stone-600 bg-white'
                    }`}
                  >
                    <div>{cType.name}</div>
                    <span className="text-[10px] text-stone-400">${cType.price.toFixed(2)} each</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Eggless & Extra Toppings */}
            <div className="space-y-2">
              <label className="flex items-center justify-between bg-emerald-50/60 border border-emerald-200/80 p-3 rounded-2xl cursor-pointer">
                <span className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                  <span className="text-base">🌱</span> 100% Eggless Recipe (+ $3.00)
                </span>
                <input
                  type="checkbox"
                  checked={isEggless}
                  onChange={(e) => setIsEggless(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {EXTRA_TOPPINGS.map((top) => {
                  const isChecked = selectedToppings.includes(top.id)
                  return (
                    <button
                      type="button"
                      key={top.id}
                      onClick={() => toggleTopping(top.id)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-left flex items-center justify-between transition-all ${
                        isChecked
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <span>{top.name.split(' ')[0]}</span>
                      <span className="text-[10px] opacity-75">+${top.price.toFixed(1)}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Card & Order Summary (5 cols) */}
        <div className="lg:col-span-5 sticky top-6 space-y-6">
          {/* Live Preview Card */}
          <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 space-y-5">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">Live Custom Preview</span>
              <span className="bg-stone-800 text-stone-300 text-[10px] px-2.5 py-1 rounded-full font-semibold">
                {selectedWeight.label} ({selectedWeight.serves})
              </span>
            </div>

            {/* Preview Image Frame */}
            <div className="relative h-52 rounded-2xl overflow-hidden bg-gradient-to-br from-amber-900/40 to-rose-950/40 border border-stone-800">
              <img
                src={selectedTheme.image || selectedFlavour.image}
                alt="Custom Cake"
                className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <span className="absolute top-3 left-3 bg-stone-900/90 backdrop-blur-md text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full border border-stone-700 shadow-md">
                {selectedTheme.name}
              </span>
              <span className="absolute top-3 right-3 bg-rose-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                {selectedTier.name.split(' ')[0]}
              </span>

              {/* Custom Message Overlay */}
              {customMessage && (
                <div className="absolute bottom-3 inset-x-3 bg-stone-950/85 backdrop-blur-md border border-amber-500/40 text-center py-2 px-3 rounded-xl shadow-lg">
                  <span className="text-[10px] text-amber-300/80 block uppercase tracking-wider font-semibold">
                    Piped Inscription
                  </span>
                  <p className="font-serif italic text-amber-200 text-sm font-bold truncate">"{customMessage}"</p>
                </div>
              )}
            </div>

            {/* Spec List */}
            <div className="space-y-2 text-xs text-stone-300 pt-1">
              <div className="flex justify-between border-b border-stone-800/60 pb-1.5">
                <span>Flavour Base</span>
                <strong className="text-white">{selectedFlavour.name}</strong>
              </div>
              <div className="flex justify-between border-b border-stone-800/60 pb-1.5">
                <span>Theme Design</span>
                <strong className="text-white">{selectedTheme.name}</strong>
              </div>
              <div className="flex justify-between border-b border-stone-800/60 pb-1.5">
                <span>Cake Weight</span>
                <strong className="text-white">
                  {selectedWeight.label} (×{selectedWeight.mult})
                </strong>
              </div>
              <div className="flex justify-between border-b border-stone-800/60 pb-1.5">
                <span>Candles ({candleCount}x)</span>
                <strong className="text-white">{selectedCandleType.name}</strong>
              </div>
              {isEggless && (
                <div className="flex justify-between text-emerald-400 font-bold border-b border-stone-800/60 pb-1.5">
                  <span>Dietary</span>
                  <span>100% Eggless</span>
                </div>
              )}
            </div>

            {/* Price breakdown */}
            <div className="pt-2 border-t border-stone-800 space-y-2">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-xs text-stone-400 block font-medium">Estimated Price</span>
                  <span className="text-[10px] text-emerald-400">Custom freshly baked to order</span>
                </div>
                <strong className="text-3xl font-bold text-white">${estimatedTotal.toFixed(2)}</strong>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full bg-rose-500 hover:bg-rose-600 active:scale-98 text-white font-bold py-4 rounded-2xl shadow-lg shadow-rose-500/25 transition-all text-sm flex items-center justify-center gap-2 mt-4"
              >
                <span>Add Custom Cake to Cart</span>
                <span>🛒</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
