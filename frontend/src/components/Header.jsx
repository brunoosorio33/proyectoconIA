import { useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'

function Header({ cartCount, onOpenCart, onOpenStore }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#c0c7ce] bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault()
            onOpenStore('/')
          }}
          className="group inline-flex items-center gap-2 text-xl font-bold text-[#00374e]"
          aria-label="ARKO - Ir al inicio"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#00374e] bg-[#00374e] text-white shadow-sm">
            <span className="font-serif text-2xl font-bold italic leading-none" style={{ transform: 'rotate(-6deg) skewX(-12deg)' }}>A</span>
          </span>
          <span>ARKO</span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          <a href="/#inicio" onClick={(event) => { event.preventDefault(); onOpenStore('/#inicio') }} className="text-sm font-semibold text-[#41484d] hover:text-[#0051d5]">Inicio</a>
          <a href="/#productos" onClick={(event) => { event.preventDefault(); onOpenStore('/#productos') }} className="text-sm font-semibold text-[#41484d] hover:text-[#0051d5]">Productos</a>
          <a href="/#sobre-nosotros" onClick={(event) => { event.preventDefault(); onOpenStore('/#sobre-nosotros') }} className="text-sm font-semibold text-[#41484d] hover:text-[#0051d5]">Sobre nosotros</a>
          <a href="/#faq" onClick={(event) => { event.preventDefault(); onOpenStore('/#faq') }} className="text-sm font-semibold text-[#41484d] hover:text-[#0051d5]">FAQ</a>
        </nav>

        <div className="flex items-center gap-1">
          <a href="/#productos" onClick={(event) => { event.preventDefault(); onOpenStore('/#productos') }} aria-label="Buscar productos" className="inline-flex h-10 w-10 items-center justify-center rounded-sm hover:bg-[#f2f3ff]">
            <Search size={20} aria-hidden="true" />
          </a>
          <button type="button" onClick={onOpenCart} aria-label={`Abrir carrito de compra, ${cartCount} productos`} className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm hover:bg-[#f2f3ff]">
            <ShoppingBag size={20} aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 min-w-5 rounded-full bg-[#0051d5] px-1 text-center font-mono text-xs text-white">{cartCount}</span>
            )}
          </button>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Cerrar navegación' : 'Abrir navegación'} className="inline-flex h-10 w-10 items-center justify-center rounded-sm hover:bg-[#f2f3ff] md:hidden">
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Navegación móvil" className="border-t border-[#c0c7ce] bg-white px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <a href="/#inicio" onClick={(event) => { event.preventDefault(); setMenuOpen(false); onOpenStore('/#inicio') }} className="rounded-sm px-3 py-2 font-semibold hover:bg-[#f2f3ff]">Inicio</a>
            <a href="/#productos" onClick={(event) => { event.preventDefault(); setMenuOpen(false); onOpenStore('/#productos') }} className="rounded-sm px-3 py-2 font-semibold hover:bg-[#f2f3ff]">Productos</a>
            <a href="/#sobre-nosotros" onClick={(event) => { event.preventDefault(); setMenuOpen(false); onOpenStore('/#sobre-nosotros') }} className="rounded-sm px-3 py-2 font-semibold hover:bg-[#f2f3ff]">Sobre nosotros</a>
            <a href="/#faq" onClick={(event) => { event.preventDefault(); setMenuOpen(false); onOpenStore('/#faq') }} className="rounded-sm px-3 py-2 font-semibold hover:bg-[#f2f3ff]">FAQ</a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
