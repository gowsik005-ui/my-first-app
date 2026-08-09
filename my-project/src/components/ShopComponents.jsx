import { useState } from 'react'

export function ProductCard({ product, isWishlisted, onAddToCart, onToggleWishlist }) {
  return (
    <article className="group bg-white rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <div className="relative h-56 bg-gradient-to-br from-amber-50 to-rose-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-stone-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          {product.category}
        </span>
        <button
          type="button"
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-200 shadow-md ${
            isWishlisted
              ? 'bg-rose-500 text-white scale-110'
              : 'bg-white/90 text-stone-400 hover:text-rose-500 hover:bg-white'
          }`}
          onClick={() => onToggleWishlist(product)}
          aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-rose-600 transition-colors">
              {product.name}
            </h3>
            {product.stock <= 10 && (
              <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                Only {product.stock} left
              </span>
            )}
          </div>
          <p className="text-stone-500 text-sm line-clamp-2 leading-relaxed">{product.desc}</p>
        </div>

        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-stone-400 block font-medium">Price</span>
            <strong className="text-xl font-bold text-stone-900">${product.price.toFixed(2)}</strong>
          </div>
          <button
            type="button"
            className="bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md flex items-center gap-2"
            onClick={() => onAddToCart(product)}
          >
            <span>Add to cart</span>
            <span className="text-xs">→</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export function ProductCatalog({ products, wishlist, onAddToCart, onToggleWishlist }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const categories = ['All', ...new Set(products.map((product) => product.category))]
  const filtered = products.filter((product) => {
    const matchesQuery = `${product.name} ${product.desc}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (category === 'All' || product.category === category)
  })

  return (
    <section className="bg-white/80 backdrop-blur-sm border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-rose-500 text-xs font-bold tracking-widest uppercase block mb-1">
            Baked fresh today
          </span>
          <h2 className="font-serif text-3xl font-bold text-stone-900">Find your perfect cake</h2>
        </div>
        <span className="text-stone-500 text-sm font-medium bg-stone-100 px-3.5 py-1.5 rounded-full w-max">
          {filtered.length} {filtered.length === 1 ? 'cake' : 'cakes'} available
        </span>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search delicious cakes..."
            className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-10 pr-4 py-3 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all"
          />
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-base">🔍</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.some((item) => item.id === product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-stone-50 rounded-2xl border border-dashed border-stone-200">
          <span className="text-5xl mb-3 block">🍰</span>
          <h3 className="font-serif text-xl font-bold text-stone-800 mb-1">No cakes found</h3>
          <p className="text-stone-500 text-sm max-w-md mx-auto mb-6">
            We couldn't find any cakes matching "{query}". Try resetting your filter or search terms.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setCategory('All')
            }}
            className="bg-stone-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-stone-800 transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}

export function WishlistPage({ items, onRemove, onMoveToCart, onMoveAllToCart, onClearWishlist, onNavigate }) {
  return (
    <section className="bg-white/80 backdrop-blur-sm border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-sm min-h-[500px] flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-100">
          <div>
            <span className="text-rose-500 text-xs font-bold tracking-widest uppercase block mb-1">
              Saved for later
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-900">Your Wishlist</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1.5 rounded-full">
              {items.length} {items.length === 1 ? 'saved cake' : 'saved cakes'}
            </span>
            {items.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={onMoveAllToCart}
                  className="bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm"
                >
                  Move all to cart
                </button>
                <button
                  type="button"
                  onClick={onClearWishlist}
                  className="text-stone-400 hover:text-rose-600 text-xs font-semibold px-2 py-2 transition-colors"
                >
                  Clear all
                </button>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="text-center py-20 px-4 bg-amber-50/40 rounded-3xl border border-dashed border-amber-200/80 my-8">
            <div className="w-20 h-20 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-inner">
              ♡
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-800 mb-2">Your wishlist is empty</h3>
            <p className="text-stone-500 text-sm max-w-md mx-auto mb-8 leading-relaxed">
              Explore our fresh collection of delicious cakes and tap the heart icon on your favorite treats to save them for later!
            </p>
            <button
              type="button"
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all"
              onClick={() => onNavigate('/')}
            >
              Discover Cakes →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative h-48 bg-gradient-to-br from-amber-50 to-rose-50 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-stone-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                    {product.category}
                  </span>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 mb-1">{product.name}</h3>
                    <p className="text-stone-500 text-xs leading-relaxed line-clamp-2">{product.desc}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-stone-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-stone-400">Unit Price</span>
                      <strong className="text-lg font-bold text-stone-900">${product.price.toFixed(2)}</strong>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                        onClick={() => onMoveToCart(product)}
                      >
                        <span>Move to cart</span>
                        <span>🛒</span>
                      </button>
                      <button
                        type="button"
                        className="w-full bg-stone-50 hover:bg-rose-50 text-stone-500 hover:text-rose-600 text-xs font-medium py-2 rounded-xl border border-stone-200 transition-colors"
                        onClick={() => onRemove(product.id)}
                      >
                        Remove from wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Footer link */}
      {items.length > 0 && (
        <div className="mt-8 pt-6 border-t border-stone-100 flex justify-between items-center text-xs text-stone-500">
          <span>Items saved in your browser storage.</span>
          <button type="button" onClick={() => onNavigate('/')} className="text-rose-500 font-bold hover:underline">
            ← Continue shopping
          </button>
        </div>
      )}
    </section>
  )
}

export function CartPage({ items, onChangeQty, onRemove, onClearCart, onNavigate }) {
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState(null)
  const [promoError, setPromoError] = useState('')
  const [shippingOption, setShippingOption] = useState('standard') // 'standard' | 'express'
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shippingCost = shippingOption === 'express' ? 5.0 : 0.0
  const taxRate = 0.05
  const taxAmount = subtotal * taxRate

  let discountAmount = 0
  if (appliedPromo?.type === 'percent') {
    discountAmount = (subtotal * appliedPromo.value) / 100
  } else if (appliedPromo?.type === 'fixed') {
    discountAmount = Math.min(subtotal, appliedPromo.value)
  }

  const grandTotal = Math.max(0, subtotal - discountAmount + taxAmount + shippingCost)

  const handleApplyPromo = (e) => {
    e.preventDefault()
    setPromoError('')
    const code = promoCode.trim().toUpperCase()
    if (!code) return

    if (code === 'SWEET10') {
      setAppliedPromo({ code: 'SWEET10', type: 'percent', value: 10, label: '10% Off Special' })
      setPromoCode('')
    } else if (code === 'CAKE5' || code === 'BAKER5') {
      setAppliedPromo({ code, type: 'fixed', value: 5, label: '$5.00 Off Bakery Discount' })
      setPromoCode('')
    } else {
      setPromoError('Invalid promo code. Try "SWEET10" or "BAKER5".')
    }
  }

  const totalItemCount = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <section className="bg-white/80 backdrop-blur-sm border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-sm min-h-[500px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-100">
        <div>
          <span className="text-rose-500 text-xs font-bold tracking-widest uppercase block mb-1">
            Ready for your celebration
          </span>
          <h2 className="font-serif text-3xl font-bold text-stone-900">Your Shopping Cart</h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1.5 rounded-full">
            {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'} in total
          </span>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              className="text-stone-400 hover:text-rose-600 text-xs font-semibold px-2 py-1 transition-colors"
            >
              Clear cart
            </button>
          )}
        </div>
      </div>

      {/* Main Cart Body */}
      {items.length === 0 ? (
        <div className="text-center py-20 px-4 bg-amber-50/30 rounded-3xl border border-dashed border-amber-200/70">
          <div className="w-20 h-20 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-inner">
            🛒
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-800 mb-2">Your cart is empty</h3>
          <p className="text-stone-500 text-sm max-w-md mx-auto mb-8 leading-relaxed">
            Looks like you haven't added any sweet treats yet! Explore our fresh cake catalog and pick something special.
          </p>
          <button
            type="button"
            className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all"
            onClick={() => onNavigate('/')}
          >
            Browse Fresh Cakes →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Item List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const itemTotal = item.price * item.qty
              const isMaxStock = item.qty >= (item.stock || 99)

              return (
                <div
                  key={item.id}
                  className="bg-white border border-stone-200/80 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-between"
                >
                  {/* Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover bg-amber-50 border border-stone-100 flex-shrink-0"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md inline-block">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-base font-bold text-stone-900">{item.name}</h3>
                      <p className="text-stone-500 text-xs font-medium">${item.price.toFixed(2)} each</p>
                    </div>
                  </div>

                  {/* Controls & Price */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                    {/* Quantity Selector */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden bg-stone-50">
                        <button
                          type="button"
                          className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-200 transition-colors font-bold text-sm"
                          onClick={() => onChangeQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-10 text-center text-sm font-bold text-stone-800">{item.qty}</span>
                        <button
                          type="button"
                          disabled={isMaxStock}
                          className={`w-8 h-8 flex items-center justify-center font-bold text-sm transition-colors ${
                            isMaxStock
                              ? 'text-stone-300 bg-stone-100 cursor-not-allowed'
                              : 'text-stone-600 hover:bg-stone-200'
                          }`}
                          onClick={() => onChangeQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      {isMaxStock && <span className="text-[9px] text-amber-600 font-bold mt-1">Max stock reached</span>}
                    </div>

                    {/* Total & Remove */}
                    <div className="text-right flex items-center gap-4">
                      <div>
                        <span className="text-[10px] text-stone-400 block font-medium">Subtotal</span>
                        <strong className="text-base font-bold text-stone-900">${itemTotal.toFixed(2)}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-rose-100 text-stone-400 hover:text-rose-600 flex items-center justify-center text-xs transition-colors"
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}

            <div className="pt-2 flex justify-between items-center text-xs text-stone-500">
              <span>Need help with a custom cake order?</span>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="text-rose-500 font-bold hover:underline"
              >
                Contact Baker →
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1 bg-stone-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-6 sticky top-6">
            <h3 className="font-serif text-2xl font-bold border-b border-stone-800 pb-4">Order Summary</h3>

            {/* Price Calculations Breakdown */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-stone-300">
                <span>Subtotal ({totalItemCount} items)</span>
                <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
              </div>

              {/* Shipping Selection */}
              <div className="py-2 border-y border-stone-800/80 space-y-2">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider block">
                  Delivery Option
                </span>
                <label className="flex items-center justify-between text-xs cursor-pointer text-stone-300 hover:text-white">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shipping"
                      value="standard"
                      checked={shippingOption === 'standard'}
                      onChange={() => setShippingOption('standard')}
                      className="accent-rose-500"
                    />
                    Standard Delivery
                  </span>
                  <span className="text-emerald-400 font-bold">FREE</span>
                </label>
                <label className="flex items-center justify-between text-xs cursor-pointer text-stone-300 hover:text-white">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shipping"
                      value="express"
                      checked={shippingOption === 'express'}
                      onChange={() => setShippingOption('express')}
                      className="accent-rose-500"
                    />
                    Express (Same-Day)
                  </span>
                  <span>$5.00</span>
                </label>
              </div>

              {/* Promo Code Box */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider block">Promo Code</span>
                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-emerald-950/80 border border-emerald-800 text-emerald-300 px-3 py-2 rounded-xl text-xs">
                    <span>
                      ✓ {appliedPromo.code} ({appliedPromo.label})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="text-stone-400 hover:text-white ml-2 font-bold"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="e.g. SWEET10"
                      className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-rose-400"
                    />
                    <button
                      type="submit"
                      className="bg-stone-700 hover:bg-stone-600 text-white font-bold text-xs px-3 py-2 rounded-xl transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {promoError && <p className="text-rose-400 text-xs font-medium">{promoError}</p>}
                {!appliedPromo && (
                  <p className="text-[11px] text-stone-400">
                    Try code <code className="text-rose-300 font-bold">SWEET10</code> for 10% off!
                  </p>
                )}
              </div>

              {/* Discount Row */}
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 text-xs font-bold">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              {/* Tax Row */}
              <div className="flex justify-between text-stone-400 text-xs">
                <span>Estimated Tax (5%)</span>
                <span>${taxAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-stone-800 flex justify-between items-end">
              <div>
                <span className="text-xs text-stone-400 block font-medium">Total Amount</span>
                <span className="text-xs text-emerald-400 font-semibold">Including tax & shipping</span>
              </div>
              <strong className="text-3xl font-bold text-white">${grandTotal.toFixed(2)}</strong>
            </div>

            {/* Checkout Button */}
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full bg-rose-500 hover:bg-rose-600 active:scale-98 text-white font-bold py-4 rounded-2xl shadow-lg shadow-rose-500/25 transition-all text-base flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <span>→</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-stone-400 text-[11px] pt-2">
              <span>✦</span>
              <span>Freshly baked & safely packaged with care</span>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal Simulation */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-fade-in relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                setIsCheckoutOpen(false)
                setOrderPlaced(false)
              }}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 text-lg font-bold"
            >
              ✕
            </button>

            {!orderPlaced ? (
              <>
                <div>
                  <span className="text-rose-500 text-xs font-bold uppercase tracking-wider block mb-1">
                    Buy Me Cakes Checkout
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-stone-900">Complete Your Celebration</h3>
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl space-y-2 border border-stone-100 text-xs">
                  <div className="flex justify-between font-semibold text-stone-700">
                    <span>Order Summary ({totalItemCount} items)</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                  <div className="text-stone-500 space-y-1 pt-1 border-t border-stone-200/60">
                    {items.map((i) => (
                      <div key={i.id} className="flex justify-between">
                        <span>
                          {i.qty}x {i.name}
                        </span>
                        <span>${(i.price * i.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery details form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setOrderPlaced(true)
                    onClearCart()
                  }}
                  className="space-y-4 text-xs"
                >
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Doe"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block">Delivery Address</label>
                    <input
                      required
                      type="text"
                      placeholder="123 Bakery Lane, Sweet City"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 block">Phone Number</label>
                      <input
                        required
                        type="tel"
                        placeholder="+1 (555) 000-1234"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-stone-700 block">Payment Method</label>
                      <select className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-400 font-medium">
                        <option>Credit / Debit Card</option>
                        <option>Cash on Delivery</option>
                        <option>Apple Pay</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all text-sm mt-4"
                  >
                    Place Order (${grandTotal.toFixed(2)})
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto font-bold">
                  ✓
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">Order Confirmed!</h3>
                <p className="text-stone-500 text-xs leading-relaxed max-w-sm mx-auto">
                  Thank you for baking with us! Your delicious order has been received and our master bakers are already preparing your celebration cake.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCheckoutOpen(false)
                    setOrderPlaced(false)
                    onNavigate('/')
                  }}
                  className="bg-stone-900 text-white font-bold text-xs px-6 py-3 rounded-xl hover:bg-stone-800 transition-colors"
                >
                  Return to Home Page
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export function AdminLayout({ page, onNavigate, onLogout, children }) {
  const links = [
    ['dashboard', '▦', 'Dashboard'],
    ['products', '◈', 'Products'],
    ['orders', '▤', 'Orders'],
    ['customers', '♙', 'Customers'],
    ['reviews', '★', 'Reviews'],
  ]
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>✦</span> Buy Me Cakes
        </div>
        <p className="sidebar-label">Workspace</p>
        {links.map(([id, icon, label]) => (
          <button
            key={id}
            type="button"
            className={page === id ? 'admin-nav active' : 'admin-nav'}
            onClick={() => onNavigate(`/admin/${id}`)}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}
        <div className="sidebar-bottom">
          <button type="button" className="admin-nav" onClick={() => onNavigate('/')}>
            ← Back to shop
          </button>
          <button type="button" className="admin-nav" onClick={onLogout}>
            ↪ Sign out
          </button>
        </div>
      </aside>
      <main className="admin-content">{children}</main>
    </div>
  )
}

export function StatCard({ label, value, note, icon }) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  )
}
