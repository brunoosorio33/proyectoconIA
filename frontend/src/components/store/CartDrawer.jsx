import { Minus, Plus, Trash2, X } from 'lucide-react'

function CartDrawer({ open, items, onClose, onChangeQuantity, onRemove }) {
  if (!open) return null

  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0)

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#131b2e]/50" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#c0c7ce] bg-white">
        <div className="flex items-center justify-between border-b border-[#c0c7ce] px-5 py-4">
          <h2 id="cart-drawer-title" className="text-xl font-semibold">Tu carrito</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar carrito" className="inline-flex h-9 w-9 items-center justify-center rounded-sm hover:bg-[#f2f3ff]">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="py-12 text-center text-[#41484d]">Tu carrito está vacío.</p>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <article key={item.product._id} className="rounded-lg border border-[#c0c7ce] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{item.product.name}</h3>
                      <p className="mt-1 font-mono text-sm tabular-nums">{Number(item.product.price).toLocaleString('es-ES')} €</p>
                    </div>
                    <button type="button" onClick={() => onRemove(item.product._id)} aria-label={`Eliminar ${item.product.name} del carrito`} className="text-[#ba1a1a]">
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-4 inline-flex items-center rounded-sm border border-[#c0c7ce]">
                    <button type="button" onClick={() => onChangeQuantity(item.product._id, -1)} aria-label="Reducir cantidad" className="p-2"><Minus size={16} /></button>
                    <span className="min-w-10 text-center text-sm font-semibold tabular-nums">{item.quantity}</span>
                    <button type="button" onClick={() => onChangeQuantity(item.product._id, 1)} aria-label="Aumentar cantidad" className="p-2"><Plus size={16} /></button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-[#c0c7ce] bg-[#f2f3ff] p-5">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Subtotal</span>
            <span className="font-mono text-xl font-semibold tabular-nums">{subtotal.toLocaleString('es-ES')} €</span>
          </div>
          <button type="button" disabled={items.length === 0} className="mt-4 w-full rounded-sm bg-[#00374e] px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
            Tramitar pedido
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartDrawer
