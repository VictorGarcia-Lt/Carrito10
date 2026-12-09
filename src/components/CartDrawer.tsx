import confetti from 'canvas-confetti';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  Store,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { DELIVERY_FEE_CLP } from '../../backend/data/menuData';
import { api } from '../services/api';
import { useCartStore } from '../store/useCartStore';

export function CartDrawer() {
  const {
    items,
    deliveryMethod,
    customerName,
    customerAddress,
    isDrawerOpen,
    setDeliveryMethod,
    setCustomerName,
    setCustomerAddress,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCartStore();

  const [copiedTicket, setCopiedTicket] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, setDrawerOpen]);

  if (!isDrawerOpen) return null;

  const totals = api.orders.calculateTotals(items, deliveryMethod);
  const ticketPayload = {
    items,
    deliveryMethod,
    customerName,
    customerAddress,
  };
  const whatsAppUrl = api.orders.buildWhatsAppUrl(ticketPayload);
  const plainTicket = api.orders.generateWhatsAppTicket(ticketPayload);

  const fireOrderConfetti = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.72, x: 0.8 },
      colors: ['#F59E0B', '#EF4444', '#FDFBF7'],
    });
  };

  const handleCopyTicket = async () => {
    try {
      await navigator.clipboard.writeText(plainTicket);
      setCopiedTicket(true);
      window.setTimeout(() => setCopiedTicket(false), 1800);
    } catch {
      // Clipboard unsupported
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido en Carrito 10"
      className="fixed inset-0 z-[95] flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
        className="fixed inset-0 bg-[#050505]/80 backdrop-blur-sm"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#1F1F23] bg-[#0E0E10] text-[#FDFBF7]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1F1F23] px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F59E0B] uppercase">
              Ticket Nocturno
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight uppercase">
              Tu Pedido ({totals.itemCount})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                aria-label="Vaciar pedido"
                className="inline-flex h-10 px-3 items-center justify-center border border-[#1F1F23] bg-[#050505] text-xs font-medium text-[#FDFBF7]/60 transition-colors hover:border-[#EF4444]/60 hover:text-[#EF4444]"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Cerrar carrito"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#1F1F23] bg-[#050505] text-[#FDFBF7] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cart Items Scrollable Area */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#FDFBF7]/25" aria-hidden="true" />
              <p className="mt-4 font-display text-2xl font-bold uppercase text-[#FDFBF7]/80">
                El carrito está vacío
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#FDFBF7]/55">
                Elige tu smash burger, completo o papas bravas desde el menú y personalízalo al gusto.
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="mt-6 min-h-[42px] border border-[#F59E0B] bg-[#F59E0B] px-5 py-2 text-xs font-bold tracking-[0.08em] text-[#050505] uppercase hover:bg-[#fbbf24]"
              >
                Ver la Carta
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <ul className="space-y-4">
                {items.map((item) => {
                  const lineTotal = api.orders.calculateItemLineTotal(item);
                  return (
                    <li
                      key={item.cartItemId}
                      className="flex gap-4 border border-[#1F1F23] bg-[#050505] p-3.5"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 shrink-0 object-cover bg-[#0E0E10]"
                      />

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-lg font-bold leading-tight uppercase text-[#FDFBF7] truncate">
                              {item.product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeItem(item.cartItemId)}
                              aria-label={`Eliminar ${item.product.name}`}
                              className="text-[#FDFBF7]/40 transition-colors hover:text-[#EF4444]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {item.selectedExtras.length > 0 && (
                            <p className="mt-1 text-xs text-[#F59E0B]">
                              + {item.selectedExtras.map((e) => e.name).join(', ')}
                            </p>
                          )}

                          {item.removedIngredients.length > 0 && (
                            <p className="mt-0.5 text-xs text-[#EF4444]/90">
                              Sin: {item.removedIngredients.join(', ')}
                            </p>
                          )}

                          {item.kitchenNotes && (
                            <p className="mt-0.5 text-xs italic text-[#FDFBF7]/55">
                              “{item.kitchenNotes}”
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="flex items-center border border-[#1F1F23] bg-[#0E0E10]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartItemId, -1)}
                              aria-label={`Quitar una unidad de ${item.product.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#FDFBF7]/75 hover:text-[#F59E0B]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-mono-tabular w-7 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartItemId, 1)}
                              aria-label={`Agregar una unidad de ${item.product.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#FDFBF7]/75 hover:text-[#F59E0B]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="font-mono-tabular text-sm font-bold text-[#F59E0B]">
                            {api.orders.formatCLP(lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Delivery Mode Selector */}
              <div className="space-y-3 border-t border-[#1F1F23] pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FDFBF7]/70 uppercase">
                  Modalidad de Entrega
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`flex min-h-[52px] flex-col items-start justify-center border px-3.5 py-2.5 text-left transition-colors ${
                      deliveryMethod === 'pickup'
                        ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#FDFBF7]'
                        : 'border-[#1F1F23] bg-[#050505] text-[#FDFBF7]/70 hover:border-[#FDFBF7]/30'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase">
                      <Store className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                      <span>Retiro en Carrito</span>
                    </div>
                    <span className="mt-0.5 text-[11px] text-[#FDFBF7]/55">Gratis · 15 min</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`flex min-h-[52px] flex-col items-start justify-center border px-3.5 py-2.5 text-left transition-colors ${
                      deliveryMethod === 'delivery'
                        ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#FDFBF7]'
                        : 'border-[#1F1F23] bg-[#050505] text-[#FDFBF7]/70 hover:border-[#FDFBF7]/30'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase">
                      <Truck className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                      <span>Delivery Nocturno</span>
                    </div>
                    <span className="font-mono-tabular mt-0.5 text-[11px] text-[#F59E0B]">
                      +{api.orders.formatCLP(DELIVERY_FEE_CLP)} CLP
                    </span>
                  </button>
                </div>

                {/* Optional Customer Details for Ticket */}
                <div className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tu nombre (opcional)"
                    aria-label="Tu nombre"
                    className="w-full border border-[#1F1F23] bg-[#050505] px-3.5 py-2.5 text-xs text-[#FDFBF7] placeholder:text-[#FDFBF7]/35 focus:border-[#F59E0B] focus:outline-none"
                  />
                  {deliveryMethod === 'delivery' && (
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Dirección de despacho (ej: Av. Providencia 1234, Depto 402)"
                      aria-label="Dirección de despacho"
                      className="w-full border border-[#1F1F23] bg-[#050505] px-3.5 py-2.5 text-xs text-[#FDFBF7] placeholder:text-[#FDFBF7]/35 focus:border-[#F59E0B] focus:outline-none"
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer Totals & WhatsApp Checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#1F1F23] bg-[#050505] px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#FDFBF7]/65">
                <span>Subtotal</span>
                <span className="font-mono-tabular">
                  {api.orders.formatCLP(totals.subtotalCLP)} CLP
                </span>
              </div>
              <div className="flex items-center justify-between text-[#FDFBF7]/65">
                <span>
                  {deliveryMethod === 'pickup' ? 'Retiro en Carrito' : 'Delivery Nocturno'}
                </span>
                <span className="font-mono-tabular">
                  {totals.deliveryFeeCLP > 0
                    ? `${api.orders.formatCLP(totals.deliveryFeeCLP)} CLP`
                    : 'Gratis'}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#1F1F23] pt-2.5 text-base font-bold text-[#FDFBF7]">
                <span>Total</span>
                <span className="font-mono-tabular text-lg text-[#F59E0B]">
                  {api.orders.formatCLP(totals.totalCLP)} CLP
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={fireOrderConfetti}
                data-cursor="PEDIR"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#F59E0B] bg-[#F59E0B] px-5 py-3 text-xs sm:text-sm font-bold tracking-[0.08em] text-[#050505] uppercase transition-colors hover:bg-[#fbbf24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Pedir por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyTicket}
                className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 border border-[#1F1F23] bg-[#0E0E10] px-4 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#FDFBF7]/75 uppercase transition-colors hover:border-[#FDFBF7]/40 hover:text-[#FDFBF7]"
              >
                {copiedTicket ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                    <span>Ticket copiado al portapapeles</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar ticket de pedido</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
