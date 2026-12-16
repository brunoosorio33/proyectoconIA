import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/store/Hero'
import ProductCard from './components/store/ProductCard'
import ProductModal from './components/store/ProductModal'
import CartDrawer from './components/store/CartDrawer'
import StoreSections from './components/store/StoreSections'
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from './services/api'

const emptyForm = {
  name: '',
  description: '',
  category: '',
  price: '',
  stock: '',
  imageUrl: '',
}

function App() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [search, setSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [view, setView] = useState(() => {
    const path = window.location.pathname.replace(/\/$/, '')
    return path === '/products' || path === '/api/products' ? 'management' : 'store'
  })

  async function loadProducts() {
    try {
      setLoading(true)
      setError('')
      const data = await getProducts()
      setProducts(data)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    function syncViewWithUrl() {
      const path = window.location.pathname.replace(/\/$/, '')
      setView(path === '/products' || path === '/api/products' ? 'management' : 'store')
    }

    window.addEventListener('popstate', syncViewWithUrl)
    return () => window.removeEventListener('popstate', syncViewWithUrl)
  }, [])

  useEffect(() => {
    let ignore = false

    getProducts()
      .then((data) => {
        if (!ignore) setProducts(data)
      })
      .catch((requestError) => {
        if (!ignore) setError(requestError.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const product = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    }

    if (!product.name || !product.description || !product.category) {
      setError('Completa nombre, descripción y categoría.')
      return
    }

    if (!Number.isFinite(product.price) || product.price < 0) {
      setError('El precio debe ser un número igual o mayor que cero.')
      return
    }

    if (!Number.isInteger(product.stock) || product.stock < 0) {
      setError('El stock debe ser un número entero igual o mayor que cero.')
      return
    }

    try {
      setError('')
      if (editingId) {
        await updateProduct(editingId, product)
      } else {
        await createProduct(product)
      }

      setForm(emptyForm)
      setEditingId(null)
      await loadProducts()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  function handleEdit(product) {
    setEditingId(product._id)
    setForm({
      name: product.name,
      description: product.description,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      imageUrl: product.imageUrl || '',
    })
  }

  async function handleDelete(product) {
    if (!window.confirm(`¿Eliminar "${product.name}"?`)) {
      return
    }

    try {
      setError('')
      await deleteProduct(product._id)
      await loadProducts()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  function openStore(path = '/') {
    window.history.pushState({}, '', path)
    setView('store')

    window.requestAnimationFrame(() => {
      const hash = path.includes('#') ? path.slice(path.indexOf('#')) : ''
      if (hash) {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
  }

  const categories = ['Todos', ...new Set(products.map((product) => product.category).filter(Boolean))]
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory
    const term = search.trim().toLowerCase()
    const matchesSearch = !term || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(term)
    return matchesCategory && matchesSearch
  })

  function addToCart(product) {
    setCartItems((current) => {
      const existing = current.find((item) => item.product._id === product._id)
      if (existing) {
        return current.map((item) => item.product._id === product._id
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
          : item)
      }
      return [...current, { product, quantity: 1 }]
    })
  }

  function changeCartQuantity(id, delta) {
    setCartItems((current) => current
      .map((item) => item.product._id === id
        ? { ...item, quantity: Math.min(Math.max(item.quantity + delta, 1), item.product.stock) }
        : item)
      .filter((item) => item.quantity > 0))
  }

  function removeFromCart(id) {
    setCartItems((current) => current.filter((item) => item.product._id !== id))
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e]">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenStore={openStore}
      />

      <main>
        {view === 'store' ? (
          <>
        <Hero products={products} />

        <section id="productos" className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase text-[#0051d5]">Catálogo seleccionado</p>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Productos disponibles</h2>
            </div>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar productos"
              aria-label="Buscar productos"
              className="w-full rounded-sm border border-[#c0c7ce] bg-white px-4 py-3 md:w-72"
            />
          </div>

          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${activeCategory === category ? 'bg-[#00374e] text-white' : 'border border-[#c0c7ce] bg-white text-[#41484d]'}`}
              >
                {category}
              </button>
            ))}
          </div>

          {loading && <p className="mt-8 rounded-lg border border-[#c0c7ce] bg-white p-5">Cargando productos...</p>}
          {error && <p className="mt-8 rounded-lg border border-red-300 bg-red-50 p-5 text-red-800">{error}</p>}

          {!loading && !error && filteredProducts.length === 0 && (
            <p className="mt-8 rounded-lg border border-[#c0c7ce] bg-white p-5 text-[#41484d]">No hay productos que coincidan con el filtro.</p>
          )}

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onDetails={setSelectedProduct}
                onAddCart={addToCart}
              />
            ))}
          </div>
        </section>

        <StoreSections />
          </>
        ) : (
          <>
        <section id="gestion" className="border-t border-[#c0c7ce] bg-[#f2f3ff] px-4 py-12 md:px-6 md:py-16">
          <p className="mb-3 font-mono text-sm font-medium uppercase text-[#0051d5]">
            Gestión de productos
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Catálogo ARKO
          </h1>
          <p className="mt-4 max-w-2xl text-[#41484d]">
            Consulta, crea, edita y elimina productos mediante la API de MongoDB.
          </p>
        </section>

        <section id="gestion-products" className="border-y border-[#c0c7ce] bg-[#f2f3ff]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <form onSubmit={handleSubmit} className="rounded-lg border border-[#c0c7ce] bg-white p-5">
                <h2 className="mb-5 text-xl font-semibold">
                  {editingId ? 'Editar producto' : 'Nuevo producto'}
                </h2>

                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1 text-sm font-semibold">
                    Nombre
                    <input name="name" value={form.name} onChange={handleChange} required className="rounded-sm border border-[#c0c7ce] px-3 py-2 font-normal" />
                  </label>

                  <label className="flex flex-col gap-1 text-sm font-semibold">
                    Descripción
                    <textarea name="description" value={form.description} onChange={handleChange} required rows="3" className="rounded-sm border border-[#c0c7ce] px-3 py-2 font-normal" />
                  </label>

                  <label className="flex flex-col gap-1 text-sm font-semibold">
                    Categoría
                    <input name="category" value={form.category} onChange={handleChange} required className="rounded-sm border border-[#c0c7ce] px-3 py-2 font-normal" />
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1 text-sm font-semibold">
                      Precio (€)
                      <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required className="rounded-sm border border-[#c0c7ce] px-3 py-2 font-normal" />
                    </label>

                    <label className="flex flex-col gap-1 text-sm font-semibold">
                      Stock
                      <input name="stock" type="number" min="0" step="1" value={form.stock} onChange={handleChange} required className="rounded-sm border border-[#c0c7ce] px-3 py-2 font-normal" />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1 text-sm font-semibold">
                    URL de imagen
                    <input name="imageUrl" type="url" value={form.imageUrl} onChange={handleChange} className="rounded-sm border border-[#c0c7ce] px-3 py-2 font-normal" />
                  </label>

                  <button type="submit" className="rounded-sm bg-[#00374e] px-5 py-3 font-semibold text-white hover:bg-[#0051d5]">
                    {editingId ? 'Guardar cambios' : 'Crear producto'}
                  </button>

                  {editingId && (
                    <button type="button" onClick={cancelEdit} className="rounded-sm border border-[#c0c7ce] px-5 py-2 font-semibold">
                      Cancelar edición
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-8">
              {loading && <p className="rounded-sm border border-[#c0c7ce] bg-white p-5">Cargando productos...</p>}
              {error && <p className="mb-4 rounded-sm border border-red-300 bg-red-50 p-4 text-red-800">{error}</p>}

              {!loading && !error && products.length === 0 && (
                <p className="rounded-sm border border-[#c0c7ce] bg-white p-5 text-[#41484d]">
                  No hay productos todavía.
                </p>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                {products.map((product) => (
                  <article key={product._id} className="rounded-lg border border-[#c0c7ce] bg-white p-5">
                    {product.imageUrl && (
                      <img src={product.imageUrl} alt={product.name} className="mb-4 h-40 w-full rounded-sm object-cover" />
                    )}
                    <p className="text-xs font-semibold uppercase text-[#0051d5]">{product.category}</p>
                    <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
                    <p className="mt-2 text-sm text-[#41484d]">{product.description}</p>
                    <p className="mt-4 font-mono text-lg font-semibold">{product.price.toLocaleString('es-ES')} €</p>
                    <p className="mt-1 text-sm text-[#41484d]">Stock: {product.stock}</p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => handleEdit(product)} className="rounded-sm border border-[#c0c7ce] px-3 py-2 font-semibold">
                        Editar
                      </button>
                      <button type="button" onClick={() => handleDelete(product)} className="rounded-sm bg-[#ba1a1a] px-3 py-2 font-semibold text-white">
                        Eliminar
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddCart={(product) => {
          addToCart(product)
          setSelectedProduct(null)
          setCartOpen(true)
        }}
      />
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeCartQuantity}
        onRemove={removeFromCart}
      />

      <Footer onOpenStore={openStore} />
    </div>
  )
}

export default App
