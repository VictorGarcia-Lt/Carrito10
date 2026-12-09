import { Check, Minus, Plus, UtensilsCrossed, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Extra } from '../../backend/models/Extra';
import type { Product } from '../../backend/models/Product';
import { api } from '../services/api';
import { useCartStore } from '../store/useCartStore';

interface ItemModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ItemModal({ product, onClose }: ItemModalProps) {
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<Extra[]>([]);
  const [kitchenNotes, setKitchenNotes] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  const addItem = useCartStore((state) => state.addItem);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);

  useEffect(() => {
    if (!product) return;
    setRemovedIngredients([]);
    setSelectedExtras([]);
    setKitchenNotes('');
    setQuantity(1);
    setImgError(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const availableExtras = api.menu.getExtras(product.category);
  const removableIngredients = product.baseIngredients.filter((ing) => ing.removable);

  const unitPrice = api.orders.calculateItemUnitPrice({
    product,
    selectedExtras,
  });
  const totalPrice = unitPrice * quantity;

  const toggleRemoveIngredient = (label: string) => {
    setRemovedIngredients((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const toggleExtra = (extra: Extra) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  const handleConfirmAdd = () => {
    addItem({
      product,
      quantity,
      removedIngredients,
      selectedExtras,
      kitchenNotes,
    });
    onClose();
    setDrawerOpen(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#050505]/85 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden border border-[#1F1F23] bg-[#0E0E10] text-[#FDFBF7]">
        {/* Modal Header with Studio Photo */}
        <div className="relative h-52 sm:h-60 w-full shrink-0 overflow-hidden bg-[#050505]">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#050505]">
              <UtensilsCrossed className="h-10 w-10 text-[#F59E0B]/70" aria-hidden="true" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/30 to-transparent"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar personalización"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center border border-[#1F1F23] bg-[#050505]/90 text-[#FDFBF7] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
                {product.category} · {product.shortTag}
              </p>
              <h2
                id="modal-product-title"
                className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#FDFBF7] uppercase"
              >
                {product.name}
              </h2>
            </div>
            <span className="font-mono-tabular text-xl font-bold text-[#F59E0B] shrink-0">
              {api.orders.formatCLP(product.priceCLP)}
            </span>
          </div>
        </div>

        {/* Scrollable Customization Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <p className="text-sm leading-relaxed text-[#FDFBF7]/75">{product.description}</p>

          {/* Removable Base Ingredients */}
          {removableIngredients.length > 0 && (
            <section aria-label="Quitar ingredientes base">
              <div className="flex items-baseline justify-between border-b border-[#1F1F23] pb-2">
                <h3 className="font-display text-lg font-bold tracking-wide text-[#FDFBF7] uppercase">
                  Quitar Ingredientes Base
                </h3>
                <span className="text-xs text-[#FDFBF7]/50">Sin costo adicional</span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {removableIngredients.map((ing) => {
                  const isRemoved = removedIngredients.includes(ing.label);
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() => toggleRemoveIngredient(ing.label)}
                      className={`flex min-h-[44px] items-center justify-between border px-3.5 py-2 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                        isRemoved
                          ? 'border-[#EF4444]/80 bg-[#EF4444]/10 text-[#FDFBF7]'
                          : 'border-[#1F1F23] bg-[#050505] text-[#FDFBF7]/80 hover:border-[#FDFBF7]/30'
                      }`}
                    >
                      <span className={isRemoved ? 'line-through text-[#FDFBF7]/60' : ''}>
                        {isRemoved ? `Sin ${ing.label.toLowerCase()}` : ing.label}
                      </span>
                      <span
                        className={`text-[11px] font-semibold uppercase ${
                          isRemoved ? 'text-[#EF4444]' : 'text-[#FDFBF7]/40'
                        }`}
                      >
                        {isRemoved ? 'Quitado' : 'Incluido'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Paid Extras */}
          {availableExtras.length > 0 && (
            <section aria-label="Sumar extras">
              <div className="flex items-baseline justify-between border-b border-[#1F1F23] pb-2">
                <h3 className="font-display text-lg font-bold tracking-wide text-[#FDFBF7] uppercase">
                  Sumar Extras de Plancha
                </h3>
                <span className="text-xs text-[#F59E0B]">Costo dinámico</span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {availableExtras.map((extra) => {
                  const isSelected = selectedExtras.some((e) => e.id === extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra)}
                      className={`flex min-h-[44px] items-center justify-between border px-3.5 py-2 text-left text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                        isSelected
                          ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#FDFBF7]'
                          : 'border-[#1F1F23] bg-[#050505] text-[#FDFBF7]/85 hover:border-[#FDFBF7]/30'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 items-center justify-center border ${
                            isSelected
                              ? 'border-[#F59E0B] bg-[#F59E0B] text-[#050505]'
                              : 'border-[#1F1F23] bg-[#0E0E10]'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span className="font-medium">{extra.name}</span>
                      </div>
                      <span className="font-mono-tabular font-semibold text-[#F59E0B]">
                        +{api.orders.formatCLP(extra.priceCLP)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Kitchen Notes */}
          <section aria-label="Notas para la cocina">
            <label
              htmlFor="kitchen-notes-input"
              className="block font-display text-lg font-bold tracking-wide text-[#FDFBF7] uppercase"
            >
              Notas para la Cocina
            </label>
            <textarea
              id="kitchen-notes-input"
              rows={2}
              value={kitchenNotes}
              onChange={(e) => setKitchenNotes(e.target.value)}
              maxLength={180}
              placeholder="Ej: Salsa aparte, bien tostado el pan o poca sal..."
              className="mt-2 w-full border border-[#1F1F23] bg-[#050505] px-3.5 py-2.5 text-sm text-[#FDFBF7] placeholder:text-[#FDFBF7]/35 focus:border-[#F59E0B] focus:outline-none"
            />
          </section>
        </div>

        {/* Sticky Footer with Quantity & Add CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1F23] bg-[#050505] px-6 py-4">
          <div className="flex items-center border border-[#1F1F23] bg-[#0E0E10]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Disminuir cantidad"
              className="inline-flex h-11 w-11 items-center justify-center text-[#FDFBF7]/80 transition-colors hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="font-mono-tabular w-10 text-center text-sm font-bold text-[#FDFBF7]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar cantidad"
              className="inline-flex h-11 w-11 items-center justify-center text-[#FDFBF7]/80 transition-colors hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirmAdd}
            data-cursor="PEDIR"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-3 border border-[#F59E0B] bg-[#F59E0B] px-6 py-2.5 text-xs sm:text-sm font-bold tracking-[0.08em] text-[#050505] uppercase transition-colors duration-150 hover:bg-[#fbbf24] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7]"
          >
            <span>Agregar al Pedido</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{api.orders.formatCLP(totalPrice)} CLP</span>
          </button>
        </div>
      </div>
    </div>
  );
}
