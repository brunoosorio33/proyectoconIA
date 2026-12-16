import { ShoppingBag, Search } from 'lucide-react'

function formatPrice(price) {
  return `${Number(price).toLocaleString('es-ES')} €`
}

function ProductCard({ product, onDetails, onAddCart }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[#c0c7ce] bg-white">
      <div className="h-52 border-b border-[#c0c7ce] bg-[#f2f3ff]">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[#71787e]">
            Sin imagen
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase text-[#0051d5]">{product.category}</p>
        <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[#41484d]">{product.description}</p>
        <p className="mt-4 font-mono text-xl font-semibold tabular-nums">{formatPrice(product.price)}</p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => onAddCart(product)} className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#00374e] px-3 py-2.5 font-semibold text-white hover:bg-[#0051d5]">
            <ShoppingBag size={18} aria-hidden="true" />
            Añadir
          </button>
          <button type="button" onClick={() => onDetails(product)} className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#c0c7ce] px-3 py-2.5 font-semibold hover:border-[#00374e]">
            <Search size={18} aria-hidden="true" />
            Detalles
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
