import { useState, useEffect } from 'react'
import './index.css'

const STICKERS = [
  {
    id: 1,
    name: "Holo Console",
    description: "Iridescent finish that changes color from every angle.",
    price: 349,
    category: "minimal",
    image: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=halo&backgroundColor=transparent"
  },
  {
    id: 2,
    name: "Caffeine Loop",
    description: "Premium matte vinyl. Water and scratch resistant.",
    price: 299,
    category: "dev",
    image: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=loop&backgroundColor=transparent"
  },
  {
    id: 3,
    name: "Syntax Entity",
    description: "Die-cut clear aesthetic. Let your laptop shine through.",
    price: 399,
    category: "dev",
    image: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=syntax&backgroundColor=transparent"
  },
  {
    id: 4,
    name: "Null Pointer",
    description: "Textured glitter details. A tribute to the void.",
    price: 329,
    category: "dev",
    image: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=null&backgroundColor=transparent"
  },
  {
    id: 5,
    name: "Glitch Art",
    description: "Lenticular sticker that shifts when you move.",
    price: 499,
    category: "art",
    image: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=glitch&backgroundColor=transparent"
  },
  {
    id: 6,
    name: "Rubber Duck",
    description: "Your silent debugging partner. Glossy finish.",
    price: 279,
    category: "dev",
    image: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=duck&backgroundColor=transparent"
  }
];

const CATEGORIES = [
  { id: 'all', name: 'All Drops', icon: '🔥' },
  { id: 'dev', name: 'Developer', icon: '💻' },
  { id: 'art', name: 'Aesthetic Art', icon: '✨' },
  { id: 'minimal', name: 'Minimalist', icon: '⚪' },
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [toastMessage, setToastMessage] = useState('');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addToCart = (sticker) => {
    setCart([...cart, sticker]);
    showToast(`Added ${sticker.name} to cart!`);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  const filteredStickers = activeCategory === 'all'
    ? STICKERS
    : STICKERS.filter(s => s.category === activeCategory);

  return (
    <>
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      {/* Toast Notification */}
      <div className={`toast ${toastMessage ? 'show' : ''}`}>
        {toastMessage}
      </div>

      {/* Cart Drawer */}
      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Collection</h2>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">Your cart is empty.<br />Start expressing yourself.</div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(index)} title="Remove">×</button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <button className="checkout-btn" onClick={() => alert('Checkout flow not implemented yet!')}>
              Secure Checkout
            </button>
          </div>
        )}
      </div>

      <div className="app-container">
        <header>
          <div className="logo">stckr.</div>
          <nav>
            <ul>
              <li><a href="#shop">Shop</a></li>
              <li><a href="#mission">Mission</a></li>
              <li><a href="#why-us">Why Us</a></li>
            </ul>
          </nav>
          <div className="header-actions">
            <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle Theme">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
              Cart
              {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </button>
          </div>
        </header>

        <main>
          {/* Ad / Promo Banner */}
          <div className="promo-banner">
            <h2>⚡ FLASH DROP: The 'Glitch Core' Collection is Live.</h2>
            <p>Use code <strong>VOID20</strong> for 20% off your entire order today.</p>
          </div>

          <section className="hero">
            <h1>Stick your <span className="highlight">identity</span><br /> everywhere.</h1>
            <p>Premium, aesthetic, and indestructible laptop stickers for creators, developers, and artists. Do not just decorate—express.</p>
          </section>

          {/* Categories */}
          <section className="categories" id="shop">
            <h2 className="section-title">Explore Collections</h2>
            <div className="category-grid">
              {CATEGORIES.map(cat => (
                <div
                  key={cat.id}
                  className="category-card"
                  style={{ borderColor: activeCategory === cat.id ? 'var(--accent-color)' : '' }}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <div className="category-icon">{cat.icon}</div>
                  <h3>{cat.name}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* Product Grid */}
          <section className="products-section">
            <div className="products-grid">
              {filteredStickers.map(sticker => (
                <div key={sticker.id} className="product-card">
                  <div className="sticker-image-wrapper">
                    <img src={sticker.image} alt={sticker.name} className="sticker-image" />
                  </div>

                  <div className="product-info">
                    <div className="product-text">
                      <h3>{sticker.name}</h3>
                      <p>{sticker.description}</p>
                    </div>
                    <div className="price-tag">
                      ₹{sticker.price}
                    </div>
                  </div>

                  <button className="add-btn" onClick={() => addToCart(sticker)}>
                    Add to Collection
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Quote Section */}
          <section className="quote-section" id="mission">
            <blockquote>
              "Your laptop is the modern artist's canvas. The outside should be as brilliant as the code you write on the inside."
            </blockquote>
            <cite>— The Stckr. Team</cite>
          </section>

          {/* Goals / Why Use Us */}
          <section className="why-section" id="why-us">
            <h2 className="section-title">Built for the Grind</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">💧</div>
                <h3>100% Waterproof</h3>
                <p>Spilled coffee? Rainstorm? No problem. Our premium vinyl is completely life-proof.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🛡️</div>
                <h3>Scratch Resistant</h3>
                <p>Protected by a heavy-duty matte laminate that resists fading, scratching, and tearing.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">✨</div>
                <h3>Zero Residue</h3>
                <p>Change your mind? Peel them off easily without leaving any sticky mess behind on your hardware.</p>
              </div>
            </div>
          </section>
        </main>

        <footer>
          <p>© 2026 stckr. All rights reserved. Express yourself.</p>
        </footer>
      </div>
    </>
  )
}

export default App
