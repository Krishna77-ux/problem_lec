import { useState } from "react";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000, emoji: "💻", desc: "High-performance computing" },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, emoji: "🎧", desc: "Premium audio experience" },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800, emoji: "👕", desc: "Casual everyday wear" },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500, emoji: "👟", desc: "Comfortable & stylish" },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300, emoji: "☕", desc: "Start your mornings right" },
];

const categories = ["All", "Electronics", "Clothing", "Home"];

const categoryMeta = {
  All:         { gradient: "linear-gradient(135deg, #667eea, #764ba2)", light: "#ede9fe", text: "#7c3aed" },
  Electronics: { gradient: "linear-gradient(135deg, #0ea5e9, #2563eb)", light: "#dbeafe", text: "#1d4ed8" },
  Clothing:    { gradient: "linear-gradient(135deg, #f472b6, #e11d48)", light: "#fce7f3", text: "#be185d" },
  Home:        { gradient: "linear-gradient(135deg, #34d399, #059669)", light: "#d1fae5", text: "#065f46" },
};

function ProductCard({ product, onAddToCart, cartItems }) {
  const meta = categoryMeta[product.category];
  const [hovered, setHovered] = useState(false);
  const inCart = cartItems.some((i) => i.id === product.id);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.13)" : "0 4px 20px rgba(0,0,0,0.07)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        border: "1px solid #f1f5f9",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{
        background: meta.gradient,
        padding: "32px 24px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}>
        <span style={{ fontSize: "52px", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))" }}>{product.emoji}</span>
        <span style={{
          background: "rgba(255,255,255,0.25)",
          color: "#fff",
          fontSize: "11px",
          fontWeight: "700",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          padding: "5px 14px",
          borderRadius: "20px",
        }}>
          {product.category}
        </span>
      </div>
      <div style={{ padding: "22px 24px 26px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <h3 style={{ margin: "0 0 6px", fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>{product.name}</h3>
          <p style={{ margin: "0 0 20px", fontSize: "13px", color: "#94a3b8" }}>{product.desc}</p>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "22px", fontWeight: "800", color: "#0f172a", fontFamily: "monospace" }}>
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            style={{
              background: inCart ? "#f1f5f9" : meta.gradient,
              color: inCart ? "#64748b" : "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "10px 22px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: inCart ? "none" : "0 4px 15px rgba(0,0,0,0.15)",
              transition: "all 0.2s",
              fontFamily: "inherit",
            }}
          >
            {inCart ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Cart Drawer ── */
function CartDrawer({ cartItems, onRemove, onClose, onClear }) {
  const total = cartItems.reduce((sum, i) => sum + i.price, 0);
  return (
    <>
      {/* Overlay */}
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
        zIndex: 200, backdropFilter: "blur(2px)",
      }} />
      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, height: "100vh",
        width: "380px", background: "#fff", zIndex: 300,
        boxShadow: "-8px 0 40px rgba(0,0,0,0.15)",
        display: "flex", flexDirection: "column",
        fontFamily: "'Segoe UI', sans-serif",
      }}>
        {/* Header */}
        <div style={{
          padding: "24px 28px",
          borderBottom: "1px solid #f1f5f9",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          background: "linear-gradient(135deg,#667eea,#764ba2)",
        }}>
          <h2 style={{ color: "#fff", fontWeight: "800", fontSize: "20px" }}>🛒 Your Cart</h2>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.2)", color: "#fff",
            border: "none", borderRadius: "50%", width: "36px", height: "36px",
            fontSize: "18px", cursor: "pointer", fontFamily: "inherit",
          }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#94a3b8" }}>
              <div style={{ fontSize: "52px", marginBottom: "16px" }}>🛒</div>
              <p style={{ fontWeight: "600", fontSize: "16px" }}>Your cart is empty</p>
              <p style={{ fontSize: "13px", marginTop: "8px" }}>Add some products to get started!</p>
            </div>
          ) : (
            cartItems.map((item) => {
              const meta = categoryMeta[item.category];
              return (
                <div key={item.id} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "14px 0", borderBottom: "1px solid #f8fafc",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div style={{
                      width: "48px", height: "48px", borderRadius: "12px",
                      background: meta.gradient,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "24px",
                    }}>{item.emoji}</div>
                    <div>
                      <p style={{ fontWeight: "700", color: "#0f172a", fontSize: "15px" }}>{item.name}</p>
                      <p style={{ color: meta.text, fontSize: "13px", fontWeight: "600" }}>
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => onRemove(item.id)} style={{
                    background: "#fef2f2", color: "#ef4444",
                    border: "none", borderRadius: "8px",
                    padding: "6px 12px", fontSize: "13px",
                    fontWeight: "700", cursor: "pointer", fontFamily: "inherit",
                  }}>Remove</button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={{ padding: "20px 28px", borderTop: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
              <span style={{ color: "#64748b", fontWeight: "600" }}>Total ({cartItems.length} items)</span>
              <span style={{ fontWeight: "800", fontSize: "20px", color: "#0f172a" }}>
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>
            <button style={{
              width: "100%", background: "linear-gradient(135deg,#667eea,#764ba2)",
              color: "#fff", border: "none", borderRadius: "14px",
              padding: "15px", fontSize: "16px", fontWeight: "700",
              cursor: "pointer", marginBottom: "10px", fontFamily: "inherit",
            }}>
              Checkout →
            </button>
            <button onClick={onClear} style={{
              width: "100%", background: "#f8fafc", color: "#64748b",
              border: "1px solid #e2e8f0", borderRadius: "14px",
              padding: "12px", fontSize: "14px", fontWeight: "600",
              cursor: "pointer", fontFamily: "inherit",
            }}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/* ── About Modal ── */
function AboutModal({ onClose }) {
  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, backdropFilter: "blur(4px)" }} />
      <div style={{
        position: "fixed", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        background: "#fff", borderRadius: "24px",
        padding: "48px", width: "460px", maxWidth: "90vw",
        zIndex: 300, textAlign: "center",
        boxShadow: "0 24px 80px rgba(0,0,0,0.2)",
        fontFamily: "'Segoe UI', sans-serif",
      }}>
        <div style={{ fontSize: "56px", marginBottom: "16px" }}>🛍️</div>
        <h2 style={{ fontSize: "26px", fontWeight: "900", color: "#0f172a", marginBottom: "12px" }}>About ShopVibe</h2>
        <p style={{ color: "#64748b", fontSize: "15px", lineHeight: "1.7", marginBottom: "24px" }}>
          ShopVibe is a curated product catalog built with React. Browse electronics, clothing, and home goods — all in one place. Search, filter, and add to cart effortlessly.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "28px" }}>
          {["⚡ Electronics", "👕 Clothing", "🏠 Home"].map(tag => (
            <span key={tag} style={{
              background: "#f1f5f9", color: "#475569",
              borderRadius: "20px", padding: "6px 14px",
              fontSize: "13px", fontWeight: "600",
            }}>{tag}</span>
          ))}
        </div>
        <button onClick={onClose} style={{
          background: "linear-gradient(135deg,#667eea,#764ba2)",
          color: "#fff", border: "none", borderRadius: "14px",
          padding: "13px 36px", fontSize: "15px", fontWeight: "700",
          cursor: "pointer", fontFamily: "inherit",
        }}>Got it!</button>
      </div>
    </>
  );
}

/* ── Deals Section ── */
function DealsSection({ onClose }) {
  const deals = [
    { emoji: "💻", name: "Laptop", original: 60000, discount: 15, category: "Electronics" },
    { emoji: "🎧", name: "Headphones", original: 2000, discount: 25, category: "Electronics" },
    { emoji: "👟", name: "Shoes", original: 2500, discount: 10, category: "Clothing" },
  ];
  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, backdropFilter: "blur(4px)" }} />
      <div style={{
        position: "fixed", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        background: "#fff", borderRadius: "24px",
        padding: "40px", width: "560px", maxWidth: "90vw",
        zIndex: 300,
        boxShadow: "0 24px 80px rgba(0,0,0,0.2)",
        fontFamily: "'Segoe UI', sans-serif",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>🔥 Today's Deals</h2>
          <button onClick={onClose} style={{
            background: "#f1f5f9", border: "none", borderRadius: "50%",
            width: "36px", height: "36px", fontSize: "16px", cursor: "pointer",
          }}>✕</button>
        </div>
        {deals.map((deal) => {
          const meta = categoryMeta[deal.category];
          const discounted = Math.round(deal.original * (1 - deal.discount / 100));
          return (
            <div key={deal.name} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "16px", borderRadius: "16px", background: "#f8fafc",
              marginBottom: "12px", border: "1px solid #f1f5f9",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{
                  width: "52px", height: "52px", borderRadius: "14px",
                  background: meta.gradient,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "24px",
                }}>{deal.emoji}</div>
                <div>
                  <div style={{ fontWeight: "700", color: "#0f172a", fontSize: "16px" }}>{deal.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                    <span style={{ textDecoration: "line-through", color: "#94a3b8", fontSize: "13px" }}>
                      ₹{deal.original.toLocaleString("en-IN")}
                    </span>
                    <span style={{ fontWeight: "800", color: "#0f172a", fontSize: "15px" }}>
                      ₹{discounted.toLocaleString("en-IN")}
                    </span>
                    <span style={{ background: "#dc2626", color: "#fff", fontSize: "11px", fontWeight: "700", padding: "2px 8px", borderRadius: "12px" }}>
                      -{deal.discount}%
                    </span>
                  </div>
                </div>
              </div>
              <button style={{
                background: "linear-gradient(135deg,#667eea,#764ba2)",
                color: "#fff", border: "none", borderRadius: "12px",
                padding: "10px 20px", fontSize: "14px", fontWeight: "700",
                cursor: "pointer", fontFamily: "inherit",
              }}>Add to Cart</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [dealsOpen, setDealsOpen] = useState(false);

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    if (!cartItems.find(item => item.id === product.id)) {
      setCartItems([...cartItems, product]);
    }
  };

  const handleRemoveFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div style={{
      minHeight: "100vh", width: "100vw", overflowX: "hidden",
      background: "linear-gradient(160deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)",
      fontFamily: "'Segoe UI', sans-serif",
    }}>
      {/* Navbar */}
      <div style={{
        width: "100%", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #e2e8f0", padding: "16px 60px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        position: "sticky", top: 0, zIndex: 100, boxSizing: "border-box",
      }}>
        <div style={{ fontWeight: "900", fontSize: "22px", background: "linear-gradient(135deg,#667eea,#764ba2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          🛍️ ShopVibe
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#64748b", cursor: "pointer" }}>Home</span>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#64748b", cursor: "pointer" }}>Products</span>
          <span onClick={() => setDealsOpen(true)} style={{ fontSize: "14px", fontWeight: "600", color: "#64748b", cursor: "pointer" }}>Deals</span>
          <span onClick={() => setAboutOpen(true)} style={{ fontSize: "14px", fontWeight: "600", color: "#64748b", cursor: "pointer" }}>About</span>
          <button onClick={() => setCartOpen(true)} style={{
            background: "linear-gradient(135deg,#667eea,#764ba2)", color: "#fff", border: "none",
            borderRadius: "10px", padding: "8px 20px", fontWeight: "700", fontSize: "14px",
            cursor: "pointer", fontFamily: "inherit",
          }}>
            🛒 Cart ({cartItems.length})
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ width: "100%", padding: "52px 60px", boxSizing: "border-box" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <p style={{ color: "#7c3aed", fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "14px" }}>
            🛍️ Our Collection
          </p>
          <h1 style={{ fontSize: "clamp(40px, 5vw, 72px)", fontWeight: "900", color: "#0f172a", margin: "0 0 14px", lineHeight: 1.1, letterSpacing: "-2px" }}>
            Discover Amazing{" "}
            <span style={{ background: "linear-gradient(135deg, #667eea, #f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Products
            </span>
          </h1>
          <p style={{ color: "#64748b", fontSize: "17px", margin: 0 }}>
            {products.length} handpicked items across {categories.length - 1} categories
          </p>
        </div>

        {/* Search Bar */}
        <div style={{
          background: "#fff", borderRadius: "18px", padding: "6px 6px 6px 22px",
          display: "flex", alignItems: "center", gap: "12px",
          boxShadow: "0 4px 30px rgba(102,126,234,0.12)", marginBottom: "28px",
          border: "1.5px solid #e0e7ff", maxWidth: "640px", margin: "0 auto 28px",
        }}>
          <span style={{ fontSize: "20px", opacity: 0.45 }}>🔍</span>
          <input type="text" placeholder="Search for products..." value={search} onChange={(e) => setSearch(e.target.value)} style={{
            flex: 1, border: "none", outline: "none", fontSize: "16px",
            color: "#0f172a", background: "transparent", fontFamily: "inherit",
          }} />
          {search && (
            <button onClick={() => setSearch("")} style={{
              background: "#f1f5f9", border: "none", borderRadius: "10px",
              padding: "7px 13px", cursor: "pointer", fontSize: "13px",
              color: "#64748b", fontWeight: "600", fontFamily: "inherit",
            }}>✕</button>
          )}
          <button style={{
            background: "linear-gradient(135deg, #667eea, #764ba2)", color: "#fff",
            border: "none", borderRadius: "13px", padding: "13px 30px",
            fontWeight: "700", fontSize: "14px", cursor: "pointer", fontFamily: "inherit",
          }}>Search</button>
        </div>

        {/* Category Pills */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "44px", justifyContent: "center" }}>
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const meta = categoryMeta[cat];
            const icon = cat === "All" ? "✦" : cat === "Electronics" ? "⚡" : cat === "Clothing" ? "👕" : "🏠";
            return (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                background: isActive ? meta.gradient : "#fff", color: isActive ? "#fff" : meta.text,
                border: isActive ? "none" : `2px solid ${meta.light}`, borderRadius: "50px",
                padding: "12px 30px", fontSize: "15px", fontWeight: "700", cursor: "pointer",
                boxShadow: isActive ? "0 8px 24px rgba(0,0,0,0.15)" : "0 2px 8px rgba(0,0,0,0.05)",
                transform: isActive ? "scale(1.06)" : "scale(1)", transition: "all 0.25s ease", fontFamily: "inherit",
              }}>
                {icon} {cat}
              </button>
            );
          })}
        </div>

        {/* Results Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
          <p style={{ color: "#94a3b8", fontSize: "15px", margin: 0 }}>
            Showing <strong style={{ color: "#0f172a" }}>{filtered.length}</strong> product{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "All" && (
              <> in <strong style={{ color: categoryMeta[activeCategory].text }}>{activeCategory}</strong></>
            )}
          </p>
          {(search || activeCategory !== "All") && (
            <button onClick={() => { setSearch(""); setActiveCategory("All"); }} style={{
              background: "none", border: "none", color: "#94a3b8", fontSize: "14px",
              cursor: "pointer", textDecoration: "underline", fontFamily: "inherit",
            }}>Reset filters</button>
          )}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "28px", width: "100%" }}>
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} cartItems={cartItems} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "100px 20px", background: "#fff", borderRadius: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
            <div style={{ fontSize: "60px", marginBottom: "20px" }}>🔍</div>
            <h3 style={{ fontSize: "24px", color: "#0f172a", fontWeight: "700", margin: "0 0 10px" }}>No products found</h3>
            <p style={{ color: "#94a3b8", margin: "0 0 28px", fontSize: "15px" }}>Try a different search term or category</p>
            <button onClick={() => { setSearch(""); setActiveCategory("All"); }} style={{
              background: "linear-gradient(135deg, #667eea, #764ba2)", color: "#fff", border: "none",
              borderRadius: "14px", padding: "14px 32px", fontSize: "15px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit",
            }}>View All Products</button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ width: "100%", background: "#0f172a", color: "#64748b", textAlign: "center", padding: "28px 60px", marginTop: "60px", fontSize: "14px", boxSizing: "border-box" }}>
        © 2025 ShopVibe. Built with React ⚡
      </div>

      {/* Modals */}
      {cartOpen && <CartDrawer cartItems={cartItems} onRemove={handleRemoveFromCart} onClose={() => setCartOpen(false)} onClear={() => setCartItems([])} />}
      {aboutOpen && <AboutModal onClose={() => setAboutOpen(false)} />}
      {dealsOpen && <DealsSection onClose={() => setDealsOpen(false)} />}
    </div>
  );
}