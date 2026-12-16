import { ShoppingBag, X } from 'lucide-react'

function ProductModal({ product, onClose, onAddCart }) {
  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#131b2e]/50 p-4" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#c0c7ce] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#c0c7ce] px-5 py-4">
          <p className="text-xs font-semibold uppercase text-[#0051d5]">{product.category}</p>
          <button type="button" onClick={onClose} aria-label="Cerrar ficha de producto" className="inline-flex h-9 w-9 items-center justify-center rounded-sm hover:bg-[#f2f3ff]">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="p-5">
          {product.imageUrl && (
            <img src={product.imageUrl} alt={product.name} className="mb-5 h-56 w-full rounded-lg border border-[#c0c7ce] object-cover" />
          )}
          <div className="flex items-start justify-between gap-4">
            <h2 id="modal-product-title" className="text-2xl font-semibold">{product.name}</h2>
            <p className="font-mono text-xl font-semibold tabular-nums">{Number(product.price).toLocaleString('es-ES')} €</p>
          </div>
          <p className="mt-4 leading-7 text-[#41484d]">{product.description}</p>
          <p className="mt-4 rounded-sm border border-[#c0c7ce] bg-[#f2f3ff] p-3 text-sm">Stock disponible: {product.stock}</p>
          <button type="button" onClick={() => onAddCart(product)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#00374e] px-5 py-3 font-semibold text-white hover:bg-[#0051d5]">
            <ShoppingBag size={18} aria-hidden="true" />
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
