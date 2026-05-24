import { useState, useEffect, useMemo } from 'react'
import { Search, Filter, ShoppingCart, MessageCircle, ChevronDown, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../contexts/AuthContext'
import { showToast } from '../components/Toast'
import EmptyState from '../components/EmptyState'

interface Product {
  id: string
  name: string
  gsm: number
  type: string
  color: string
  price: number
  unit: string
  seller: string
  sellerId: string
  image?: string | null
  status?: string
  createdAt?: string
}

interface InventoryResponse {
  items: Product[]
}

export default function Marketplace() {
  const { user } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(true)
  const [fabricType, setFabricType] = useState('')
  const [gsmMin, setGsmMin] = useState('')
  const [gsmMax, setGsmMax] = useState('')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc'>('newest')

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    setLoading(true)
    try {
      const data = await api.get<InventoryResponse>('/inventory')
      setProducts(data.items || [])
    } catch {
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.type?.toLowerCase().includes(q) ||
          p.color?.toLowerCase().includes(q) ||
          p.seller?.toLowerCase().includes(q),
      )
    }

    if (fabricType) {
      result = result.filter((p) => p.type === fabricType)
    }

    if (gsmMin) result = result.filter((p) => p.gsm >= Number(gsmMin))
    if (gsmMax) result = result.filter((p) => p.gsm <= Number(gsmMax))
    if (priceMin) result = result.filter((p) => p.price >= Number(priceMin))
    if (priceMax) result = result.filter((p) => p.price <= Number(priceMax))

    if (sortBy === 'price_asc') result.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price_desc') result.sort((a, b) => b.price - a.price)
    else result.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))

    return result
  }, [products, searchQuery, fabricType, gsmMin, gsmMax, priceMin, priceMax, sortBy])

  function clearFilters() {
    setFabricType('')
    setGsmMin('')
    setGsmMax('')
    setPriceMin('')
    setPriceMax('')
  }

  async function handleAddToWatchlist(productId: string) {
    if (!user) {
      showToast('info', 'Please sign in to add items to your watchlist')
      return
    }
    try {
      await api.post('/watchlist', { itemId: productId })
      showToast('success', 'Added to watchlist')
    } catch {
      showToast('error', 'Failed to add to watchlist')
    }
  }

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
            {user ? (
              <Link
                to={
                  user.role === 'ADMIN'
                    ? '/admin'
                    : user.role === 'SELLER'
                      ? '/seller-dashboard'
                      : '/buyer-dashboard'
                }
                className="sb-btn-primary text-sm py-2 px-4"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="sb-btn-secondary text-sm py-2 px-4">Sign In</Link>
                <Link to="/signup" className="sb-btn-primary text-sm py-2 px-4">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="sb-role-pill mb-6 inline-flex">B2B Fabric Marketplace</span>
          <h1 className="text-5xl md:text-7xl text-[var(--sb-text)] mb-6" style={{ fontWeight: 400, lineHeight: 1.0 }}>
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
              { value: String(products.length || '0'), label: 'Fabrics Listed' },
              { value: String(new Set(products.map((p) => p.sellerId)).size || '0'), label: 'Sellers' },
              { value: '98%', label: 'Quality Score' },
            ].map((s) => (
              <div key={s.label} className="sb-card px-6 py-3 text-center">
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
            <button onClick={fetchProducts} className="sb-btn-primary">Search</button>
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
                  <button onClick={() => setShowFilters(false)} className="text-xs text-[var(--sb-text-muted)] hover:text-[var(--sb-text)]">
                    Hide
                  </button>
                </div>

                <div>
                  <p className="sb-label mb-2">Fabric Type</p>
                  <select className="sb-select" value={fabricType} onChange={(e) => setFabricType(e.target.value)}>
                    <option value="">All Types</option>
                    <option>Cotton</option>
                    <option>Denim</option>
                    <option>Silk</option>
                    <option>Polyester</option>
                    <option>Linen</option>
                    <option>Knit</option>
                  </select>
                </div>

                <div>
                  <p className="sb-label mb-2">GSM Range</p>
                  <div className="flex gap-2">
                    <input placeholder="Min" className="sb-input" type="number" value={gsmMin} onChange={(e) => setGsmMin(e.target.value)} />
                    <input placeholder="Max" className="sb-input" type="number" value={gsmMax} onChange={(e) => setGsmMax(e.target.value)} />
                  </div>
                </div>

                <div>
                  <p className="sb-label mb-2">Price (BDT)</p>
                  <div className="flex gap-2">
                    <input placeholder="Min" className="sb-input" type="number" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} />
                    <input placeholder="Max" className="sb-input" type="number" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} />
                  </div>
                </div>

                <button onClick={clearFilters} className="sb-btn-secondary w-full text-sm">Clear Filters</button>
              </div>
            </div>
          )}

          {/* Product grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-[var(--sb-text-secondary)]">
                Showing <span className="text-[var(--sb-text)]">{filteredProducts.length}</span> results
              </p>
              <div className="flex items-center gap-2">
                {!showFilters && (
                  <button onClick={() => setShowFilters(true)} className="sb-btn-secondary text-sm py-1.5 px-3">
                    <Filter className="w-4 h-4" /> Filters
                  </button>
                )}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="sb-select text-sm py-1.5 px-3"
                >
                  <option value="newest">Newest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-[var(--sb-green)] animate-spin" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <EmptyState
                title="No fabrics found"
                message={searchQuery ? 'Try adjusting your search or filters.' : 'No inventory items listed yet.'}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="sb-marketplace-card">
                    <div className="aspect-[4/3] bg-[var(--sb-surface)] flex items-center justify-center">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[var(--sb-text-muted)] text-sm">Fabric Image</span>
                      )}
                    </div>
                    <div className="p-4 space-y-3">
                      <h3 className="text-lg text-[var(--sb-text)]" style={{ letterSpacing: '-0.16px' }}>
                        {product.name}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: 'Type', value: product.type },
                          { label: 'GSM', value: product.gsm },
                          { label: 'Color', value: product.color },
                        ].map((chip) => (
                          <span key={chip.label} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0f0f0f]/70 border border-[#242424]">
                            <span className="sb-label text-[10px]">{chip.label}:</span>
                            <span className="text-xs text-[var(--sb-text)]">{chip.value}</span>
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-lg text-[var(--sb-green)]">
                          &#x09F3;{product.price}
                          <span className="text-xs text-[var(--sb-text-muted)] ml-1">/{product.unit}</span>
                        </p>
                        <p className="text-xs text-[var(--sb-text-muted)]">{product.seller}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="sb-btn-primary flex-1 text-xs py-2">Request Quote</button>
                        <button className="sb-btn-secondary p-2">
                          <MessageCircle className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleAddToWatchlist(product.id)}
                          className="sb-btn-secondary p-2"
                          title="Add to watchlist"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
