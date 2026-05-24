import { useState } from 'react'
import { Search, Filter, ShoppingCart, MessageCircle, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

const SAMPLE_PRODUCTS = [
  { id: '1', name: 'Premium Cotton Twill', gsm: 280, type: 'Cotton', color: 'Navy Blue', price: 420, unit: 'yard', seller: 'Rahim Fabrics', image: null },
  { id: '2', name: 'Denim 12oz Deadstock', gsm: 340, type: 'Denim', color: 'Indigo', price: 550, unit: 'yard', seller: 'Kamal Textiles', image: null },
  { id: '3', name: 'Silk Chiffon Surplus', gsm: 60, type: 'Silk', color: 'Ivory', price: 890, unit: 'yard', seller: 'Nasreen Collections', image: null },
  { id: '4', name: 'Polyester Crepe', gsm: 120, type: 'Polyester', color: 'Black', price: 280, unit: 'yard', seller: 'BD Surplus Hub', image: null },
  { id: '5', name: 'Linen Blend Remnant', gsm: 200, type: 'Linen', color: 'Natural', price: 650, unit: 'yard', seller: 'Islampur Fabrics Co', image: null },
  { id: '6', name: 'Jersey Knit Deadstock', gsm: 180, type: 'Knit', color: 'Heather Gray', price: 320, unit: 'yard', seller: 'Rahim Fabrics', image: null },
]

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(true)

  return (
    <div className="sb-marketplace-page">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0f0f0f]/70 backdrop-blur-xl border-b border-[var(--sb-border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--sb-green)] flex items-center justify-center text-black font-semibold text-sm">
              FL
            </div>
            <span className="text-[var(--sb-text)] font-medium">Fabricloop</span>
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/login" className="sb-btn-secondary text-sm py-2 px-4">
              Sign In
            </Link>
            <Link to="/login" className="sb-btn-primary text-sm py-2 px-4">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="sb-role-pill mb-6 inline-flex">B2B Fabric Marketplace</span>
          <h1
            className="text-5xl md:text-7xl text-[var(--sb-text)] mb-6"
            style={{ fontWeight: 400, lineHeight: 1.0 }}
          >
            Discover surplus fabric
            <br />
            from Islampur
          </h1>
          <p className="text-base md:text-lg text-[var(--sb-text-secondary)] max-w-2xl mx-auto mb-8">
            The largest B2B deadstock fabric marketplace in South Asia. AI-powered search, verified sellers,
            sustainability-first supply chain.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-6 mb-10">
            {[
              { value: '2,400+', label: 'Fabrics Listed' },
              { value: '500+', label: 'Verified Sellers' },
              { value: '98%', label: 'Quality Score' },
            ].map((s) => (
              <div
                key={s.label}
                className="sb-card px-6 py-3 text-center"
              >
                <p className="text-xl font-medium text-[var(--sb-text)]">{s.value}</p>
                <p className="sb-label mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--sb-text-muted)]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fabrics by name, type, color, GSM..."
                className="sb-input pl-10"
              />
            </div>
            <button className="sb-btn-primary">Search</button>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex gap-6">
          {/* Filters sidebar */}
          {showFilters && (
            <div className="hidden lg:block w-[288px] flex-shrink-0">
              <div className="sb-panel p-5 sticky top-[80px] space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-[var(--sb-text)]">Filters</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="text-xs text-[var(--sb-text-muted)] hover:text-[var(--sb-text)]"
                  >
                    Hide
                  </button>
                </div>

                {/* Fabric type */}
                <div>
                  <p className="sb-label mb-2">Fabric Type</p>
                  <select className="sb-select">
                    <option value="">All Types</option>
                    <option>Cotton</option>
                    <option>Denim</option>
                    <option>Silk</option>
                    <option>Polyester</option>
                    <option>Linen</option>
                    <option>Knit</option>
                  </select>
                </div>

                {/* GSM Range */}
                <div>
                  <p className="sb-label mb-2">GSM Range</p>
                  <div className="flex gap-2">
                    <input placeholder="Min" className="sb-input" />
                    <input placeholder="Max" className="sb-input" />
                  </div>
                </div>

                {/* Price range */}
                <div>
                  <p className="sb-label mb-2">Price (BDT)</p>
                  <div className="flex gap-2">
                    <input placeholder="Min" className="sb-input" />
                    <input placeholder="Max" className="sb-input" />
                  </div>
                </div>

                {/* New products toggle */}
                <div className="sb-card-accent p-3 flex items-center justify-between">
                  <span className="text-sm text-[var(--sb-green)]">New products only</span>
                  <div className="w-10 h-5 bg-[var(--sb-border)] rounded-full relative cursor-pointer">
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-[var(--sb-text-muted)] transition-transform" />
                  </div>
                </div>

                <button className="sb-btn-primary w-full">Apply Filters</button>
              </div>
            </div>
          )}

          {/* Product grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-[var(--sb-text-secondary)]">
                Showing <span className="text-[var(--sb-text)]">{SAMPLE_PRODUCTS.length}</span> results
              </p>
              <div className="flex items-center gap-2">
                {!showFilters && (
                  <button
                    onClick={() => setShowFilters(true)}
                    className="sb-btn-secondary text-sm py-1.5 px-3"
                  >
                    <Filter className="w-4 h-4" /> Filters
                  </button>
                )}
                <button className="sb-btn-secondary text-sm py-1.5 px-3">
                  Sort <ChevronDown className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {SAMPLE_PRODUCTS.map((product) => (
                <div key={product.id} className="sb-marketplace-card">
                  {/* Image placeholder */}
                  <div className="aspect-[4/3] bg-[var(--sb-surface)] flex items-center justify-center">
                    <span className="text-[var(--sb-text-muted)] text-sm">Fabric Image</span>
                  </div>
                  <div className="p-4 space-y-3">
                    <h3
                      className="text-lg text-[var(--sb-text)]"
                      style={{ letterSpacing: '-0.16px' }}
                    >
                      {product.name}
                    </h3>
                    {/* Data chips */}
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: 'Type', value: product.type },
                        { label: 'GSM', value: product.gsm },
                        { label: 'Color', value: product.color },
                      ].map((chip) => (
                        <span
                          key={chip.label}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0f0f0f]/70 border border-[#242424]"
                        >
                          <span className="sb-label text-[10px]">{chip.label}:</span>
                          <span className="text-xs text-[var(--sb-text)]">{chip.value}</span>
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-lg text-[var(--sb-green)]">
                        ৳{product.price}
                        <span className="text-xs text-[var(--sb-text-muted)] ml-1">/{product.unit}</span>
                      </p>
                      <p className="text-xs text-[var(--sb-text-muted)]">{product.seller}</p>
                    </div>
                    {/* Action buttons */}
                    <div className="flex gap-2">
                      <button className="sb-btn-primary flex-1 text-xs py-2">Request Quote</button>
                      <button className="sb-btn-secondary p-2">
                        <MessageCircle className="w-4 h-4" />
                      </button>
                      <button className="sb-btn-secondary p-2">
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
