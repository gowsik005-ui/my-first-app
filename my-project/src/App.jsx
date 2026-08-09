import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Contact from './components/Contact'
import Reviews from './components/Reviews'
import Faq from './components/Faq'
import CustomCakePage from './components/CustomCakePage'
import { AdminLayout, CartPage, ProductCatalog, StatCard, WishlistPage } from './components/ShopComponents'
import { demoCustomers, demoOrders, products } from './data/products'

const readStorage = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback
  } catch {
    return fallback
  }
}

const shopPages = new Set(['home', 'custom', 'wishlist', 'cart', 'reviews', 'faq', 'contact', 'flavour', 'themes'])
const adminPages = new Set(['dashboard', 'products', 'orders', 'customers', 'reviews'])

const getRoute = () => {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  if (path.startsWith('/admin')) {
    const page = path.split('/')[2] || 'dashboard'
    return { type: 'admin', page: adminPages.has(page) ? page : 'dashboard' }
  }
  const page = path === '/' ? 'home' : path.slice(1)
  return { type: 'shop', page: shopPages.has(page) ? page : 'home' }
}

function OrderTable({ orders }) {
  return (
    <div className="admin-table">
      <div className="table-head">
        <span>Order</span>
        <span>Customer</span>
        <span>Date</span>
        <span>Status</span>
        <span>Total</span>
      </div>
      {orders.map((order) => (
        <div className="table-row" key={order.id}>
          <strong>{order.id}</strong>
          <span>{order.customer}</span>
          <span>{order.date}</span>
          <span>
            <b className={`status-pill ${order.status.toLowerCase()}`}>{order.status}</b>
          </span>
          <strong>${order.total.toFixed(2)}</strong>
        </div>
      ))}
    </div>
  )
}

function AdminPage({ page, onNavigate, onLogout }) {
  const stats = [
    { label: 'Total revenue', value: '$12,840', note: '+12.5% this month', icon: '$' },
    { label: 'Orders', value: '248', note: '+8.2% this month', icon: '▤' },
    { label: 'Customers', value: '1,429', note: '+18.4% this month', icon: '♙' },
    { label: 'Reviews', value: '96', note: '4.9 average rating', icon: '★' },
  ]
  const title =
    { dashboard: 'Good morning, baker', products: 'Products', orders: 'Orders', customers: 'Customers', reviews: 'Reviews' }[
      page
    ] || 'Dashboard'

  return (
    <AdminLayout page={page} onNavigate={onNavigate} onLogout={onLogout}>
      <div className="admin-topbar">
        <div>
          <span className="eyebrow">Admin workspace</span>
          <h1>{title}</h1>
        </div>
        <div className="admin-user">
          <span className="avatar">AB</span>
          <div>
            <strong>Admin Baker</strong>
            <small>Store owner</small>
          </div>
        </div>
      </div>
      {page === 'dashboard' && (
        <>
          <div className="stat-grid">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
          <div className="admin-grid">
            <div className="admin-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent orders</h2>
                  <p>Keep an eye on today's celebrations.</p>
                </div>
                <button type="button" className="text-button" onClick={() => onNavigate('/admin/orders')}>
                  View all →
                </button>
              </div>
              <OrderTable orders={demoOrders.slice(0, 3)} />
            </div>
            <div className="admin-panel">
              <div className="panel-heading">
                <div>
                  <h2>Top cakes</h2>
                  <p>Most loved this month.</p>
                </div>
              </div>
              {products.slice(0, 4).map((product, index) => (
                <div className="top-product" key={product.id}>
                  <span className="rank">0{index + 1}</span>
                  <span>{product.name}</span>
                  <strong>{[86, 72, 64, 51][index]} sold</strong>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      {page === 'products' && (
        <div className="admin-panel">
          <div className="panel-heading">
            <div>
              <h2>Product catalogue</h2>
              <p>Manage prices, inventory and availability.</p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.alert('Product creation form coming next.')}
            >
              + Add product
            </button>
          </div>
          <div className="admin-table">
            <div className="table-head">
              <span>Product</span>
              <span>Category</span>
              <span>Price</span>
              <span>Stock</span>
              <span>Status</span>
            </div>
            {products.map((product) => (
              <div className="table-row" key={product.id}>
                <span className="table-product">
                  <img src={product.image} alt="" />
                  {product.name}
                </span>
                <span>{product.category}</span>
                <span>${product.price.toFixed(2)}</span>
                <span>{product.stock}</span>
                <span>
                  <b className="status-pill delivered">Active</b>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {page === 'orders' && (
        <div className="admin-panel">
          <div className="panel-heading">
            <div>
              <h2>All orders</h2>
              <p>Track and fulfil every customer order.</p>
            </div>
          </div>
          <OrderTable orders={demoOrders} />
        </div>
      )}
      {page === 'customers' && (
        <div className="admin-panel">
          <div className="panel-heading">
            <div>
              <h2>Customer directory</h2>
              <p>Your sweetest regulars.</p>
            </div>
          </div>
          <div className="admin-table">
            <div className="table-head">
              <span>Customer</span>
              <span>Email</span>
              <span>Orders</span>
              <span>Total spent</span>
            </div>
            {demoCustomers.map((customer) => (
              <div className="table-row" key={customer.email}>
                <span className="table-product">
                  <span className="avatar small">
                    {customer.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </span>
                  {customer.name}
                </span>
                <span>{customer.email}</span>
                <span>{customer.orders}</span>
                <span>${customer.spent.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {page === 'reviews' && (
        <div className="admin-panel">
          <div className="panel-heading">
            <div>
              <h2>Review moderation</h2>
              <p>Recent feedback from your community.</p>
            </div>
          </div>
          {[
            'Absolutely delicious and beautifully decorated!',
            'The strawberry shortcake was fresh and light.',
            'Perfect custom cake for our anniversary.',
          ].map((review, index) => (
            <div className="admin-review" key={review}>
              <div className="avatar small">{['EV', 'MB', 'DL'][index]}</div>
              <div>
                <strong>{['Eleanor Vance', 'Marcus Brody', 'David Miller'][index]}</strong>
                <div className="stars">★★★★★</div>
                <p>{review}</p>
              </div>
              <b className="status-pill delivered">Published</b>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}

function App() {
  const [route, setRoute] = useState(getRoute)
  const [cart, setCart] = useState(() => readStorage('buy-me-cakes-cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('buy-me-cakes-wishlist', []))
  const [adminAuthenticated, setAdminAuthenticated] = useState(
    () => localStorage.getItem('buy-me-cakes-admin') === 'true',
  )
  const [toastMessage, setToastMessage] = useState(null)

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart])
  const wishlistCount = wishlist.length

  useEffect(() => {
    localStorage.setItem('buy-me-cakes-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('buy-me-cakes-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    const onPopState = () => setRoute(getRoute())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const triggerToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage(null)
    }, 3000)
  }

  const navigate = (path) => {
    window.history.pushState({}, '', path)
    setRoute(getRoute())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id)
      if (found) {
        if (found.qty >= product.stock) {
          triggerToast(`Maximum stock limit (${product.stock}) reached for "${product.name}"!`)
          return current
        }
        triggerToast(`Updated "${product.name}" quantity in cart! 🛒`)
        return current.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
      }
      triggerToast(`Added "${product.name}" to cart! 🍰`)
      return [...current, { ...product, qty: 1 }]
    })
  }

  const changeQty = (id, qty) => {
    setCart((current) => {
      if (qty < 1) {
        triggerToast('Removed item from cart.')
        return current.filter((item) => item.id !== id)
      }
      return current.map((item) => (item.id === id ? { ...item, qty } : item))
    })
  }

  const removeFromCart = (id) => {
    const item = cart.find((i) => i.id === id)
    setCart((current) => current.filter((i) => i.id !== id))
    if (item) triggerToast(`Removed "${item.name}" from cart.`)
  }

  const clearCart = () => {
    setCart([])
    triggerToast('Shopping cart cleared.')
  }

  const toggleWishlist = (product) => {
    setWishlist((current) => {
      const exists = current.some((item) => item.id === product.id)
      if (exists) {
        triggerToast(`Removed "${product.name}" from wishlist.`)
        return current.filter((item) => item.id !== product.id)
      } else {
        triggerToast(`Saved "${product.name}" to wishlist! ♡`)
        return [...current, product]
      }
    })
  }

  const removeFromWishlist = (id) => {
    const item = wishlist.find((i) => i.id === id)
    setWishlist((current) => current.filter((i) => i.id !== id))
    if (item) triggerToast(`Removed "${item.name}" from wishlist.`)
  }

  const clearWishlist = () => {
    setWishlist([])
    triggerToast('Wishlist cleared.')
  }

  const moveToCart = (product) => {
    addToCart(product)
    setWishlist((current) => current.filter((item) => item.id !== product.id))
  }

  const moveAllToCart = () => {
    if (wishlist.length === 0) return
    wishlist.forEach((product) => {
      setCart((current) => {
        const found = current.find((item) => item.id === product.id)
        if (found) {
          return current.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
        }
        return [...current, { ...product, qty: 1 }]
      })
    })
    setWishlist([])
    triggerToast('Moved all saved cakes to cart! 🛒')
  }

  if (route.type === 'admin') {
    if (!adminAuthenticated)
      return (
        <div className="admin-login">
          <div className="login-card">
            <span className="brand-mark">✦</span>
            <span className="eyebrow">Buy Me Cakes</span>
            <h1>Welcome back, baker</h1>
            <p>Sign in to manage your cake shop.</p>
            <button
              type="button"
              className="btn btn-primary full-width"
              onClick={() => {
                localStorage.setItem('buy-me-cakes-admin', 'true')
                setAdminAuthenticated(true)
                navigate('/admin/dashboard')
              }}
            >
              Enter admin panel
            </button>
            <button type="button" className="text-button" onClick={() => navigate('/')}>
              ← Back to shop
            </button>
          </div>
        </div>
      )
    return (
      <AdminPage
        page={route.page}
        onNavigate={navigate}
        onLogout={() => {
          localStorage.removeItem('buy-me-cakes-admin')
          setAdminAuthenticated(false)
          navigate('/')
        }}
      />
    )
  }

  const navItems = [
    { id: 'home', label: 'Shop', badge: null },
    { id: 'custom', label: 'Custom Cake ✦', badge: 'Build' },
    { id: 'wishlist', label: 'Wishlist', badge: wishlistCount },
    { id: 'cart', label: 'Cart', badge: cartCount },
    { id: 'reviews', label: 'Reviews', badge: null },
    { id: 'faq', label: 'FAQ', badge: null },
    { id: 'contact', label: 'Contact', badge: null },
  ]

  return (
    <div className="app-container relative">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-stone-900 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl border border-stone-700 animate-slide-down flex items-center gap-2">
          <span>✦</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* App Header */}
      <header className="app-header">
        <div className="header-top flex items-center justify-between">
          <button type="button" className="brand" onClick={() => navigate('/')}>
            <span className="brand-mark">✦</span>
            <span>
              BUY ME <b>CAKES</b>
            </span>
          </button>
          <a
            className="admin-link text-xs font-bold text-rose-500 hover:text-stone-900 transition-colors"
            href="/admin"
            onClick={(event) => {
              event.preventDefault()
              navigate('/admin')
            }}
          >
            Admin panel ↗
          </a>
        </div>

        <div className="hero-copy">
          <span className="eyebrow">Made with joy, served with love</span>
          <h1>
            Every celebration
            <br />
            <em>deserves cake.</em>
          </h1>
          <p>Small-batch bakes, beautiful designs and the kind of sweetness that makes moments memorable.</p>
        </div>
      </header>

      {/* Tailwind Styled Navbar with Badges */}
      <nav
        className="main-nav flex items-center gap-2 px-6 py-4 overflow-x-auto max-w-6xl mx-auto scrollbar-none"
        aria-label="Main navigation"
      >
        {navItems.map(({ id, label, badge }) => {
          const href = id === 'home' ? '/' : `/${id}`
          const isActive = route.page === id

          return (
            <a
              href={href}
              key={id}
              onClick={(event) => {
                event.preventDefault()
                navigate(href)
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                isActive
                  ? 'bg-stone-900 text-white shadow-md'
                  : id === 'custom'
                    ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                    : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
              }`}
            >
              <span>{label}</span>
              {badge !== null && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-rose-500 text-white'
                      : typeof badge === 'number' && badge > 0
                        ? 'bg-rose-100 text-rose-700'
                        : typeof badge === 'string'
                          ? 'bg-amber-200 text-amber-900 font-extrabold'
                          : 'hidden'
                  }`}
                >
                  {badge}
                </span>
              )}
            </a>
          )
        })}
      </nav>

      {/* Main Page Routing */}
      <main className="app-main max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {['home', 'flavour', 'themes'].includes(route.page) ? (
          <ProductCatalog
            products={products}
            wishlist={wishlist}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
          />
        ) : route.page === 'custom' ? (
          <CustomCakePage onAddToCart={addToCart} onNavigate={navigate} />
        ) : route.page === 'wishlist' ? (
          <WishlistPage
            items={wishlist}
            onRemove={removeFromWishlist}
            onMoveToCart={moveToCart}
            onMoveAllToCart={moveAllToCart}
            onClearWishlist={clearWishlist}
            onNavigate={navigate}
          />
        ) : route.page === 'cart' ? (
          <CartPage
            items={cart}
            onChangeQty={changeQty}
            onRemove={removeFromCart}
            onClearCart={clearCart}
            onNavigate={navigate}
          />
        ) : route.page === 'contact' ? (
          <Contact />
        ) : route.page === 'reviews' ? (
          <Reviews />
        ) : (
          <Faq />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <span>✦</span> Freshly baked for your best days · © {new Date().getFullYear()} Buy Me Cakes
      </footer>
    </div>
  )
}

export default App
