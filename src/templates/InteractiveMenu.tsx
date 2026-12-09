import { Check, Plus, SlidersHorizontal, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type MouseEvent } from 'react';
import type { Product, ProductCategory } from '../../backend/models/Product';
import { api } from '../services/api';
import { useCartStore } from '../store/useCartStore';

interface MenuCardProps {
  product: Product;
  onCustomize: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  justAdded: boolean;
}

function MenuCard({ product, onCustomize, onQuickAdd, justAdded }: MenuCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 7;
    const rotateX = (0.5 - y) * 7;
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="group flex flex-col justify-between border border-[#1F1F23] bg-[#0E0E10] transition-[border-color,transform] duration-200 ease-out hover:border-[#F59E0B]/60 will-change-transform"
    >
      <div>
        {/* Studio 4:3 Image Slot */}
        <div
          onClick={() => onCustomize(product)}
          data-cursor="PERSONALIZAR"
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#050505]"
        >
          {!imgError ? (
            <img
              src={product.image}
              alt={`${product.name} — ${product.category}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E0E10] via-[#141418] to-[#050505] p-6 text-center">
              <UtensilsCrossed className="h-8 w-8 text-[#F59E0B]/70" aria-hidden="true" />
              <span className="font-display text-xl font-bold tracking-wide text-[#FDFBF7]/80 uppercase">
                {product.name}
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-transparent to-transparent opacity-60"
          />
        </div>

        {/* Card Content */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#FDFBF7]/55 uppercase">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F59E0B]">{product.shortTag}</span>
          </div>

          <div className="mt-2.5 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FDFBF7] uppercase">
              {product.name}
            </h3>
            <span className="font-mono-tabular text-lg font-semibold text-[#F59E0B] whitespace-nowrap shrink-0">
              {api.orders.formatCLP(product.priceCLP)}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#FDFBF7]/70">
            {product.description}
          </p>
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-2 flex items-center gap-3 border-t border-[#1F1F23] px-6 py-4">
        <button
          type="button"
          onClick={() => onCustomize(product)}
          data-cursor="PERSONALIZAR"
          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 border border-[#1F1F23] bg-[#050505] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#FDFBF7] uppercase transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F59E0B] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Personalizar</span>
        </button>

        <button
          type="button"
          onClick={() => onQuickAdd(product)}
          data-cursor="PEDIR"
          className={`inline-flex min-h-[42px] items-center justify-center gap-2 border px-4 py-2 text-xs font-bold tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7] ${
            justAdded
              ? 'border-[#F59E0B] bg-[#050505] text-[#F59E0B]'
              : 'border-[#F59E0B] bg-[#F59E0B] text-[#050505] hover:bg-[#fbbf24]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Agregado</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Agregar</span>
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}

interface InteractiveMenuProps {
  onCustomizeProduct: (product: Product) => void;
}

export function InteractiveMenu({ onCustomizeProduct }: InteractiveMenuProps) {
  const categories = api.menu.getCategories();
  const [activeCategory, setActiveCategory] = useState<'Todos' | ProductCategory>('Todos');
  const [recentAddedId, setRecentAddedId] = useState<string | null>(null);

  const addItem = useCartStore((state) => state.addItem);

  const products = api.menu.getByCategory(activeCategory);

  const handleQuickAdd = (product: Product) => {
    addItem({ product, quantity: 1 });
    setRecentAddedId(product.id);
    window.setTimeout(() => {
      setRecentAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  return (
    <section
      id="menu"
      aria-label="Catálogo Carrito 10"
      className="border-b border-[#1F1F23] bg-[#050505] py-24 px-6"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header & Filters */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1F1F23] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#F59E0B] uppercase">
              Carta Nocturna · Precios en CLP
            </p>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl font-extrabold tracking-tight text-[#FDFBF7] uppercase text-balance">
              El Menú de Culto
            </h2>
          </div>

          {/* Animated Category Filters */}
          <div
            role="tablist"
            aria-label="Filtrar carta por categoría"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  data-cursor="EXPLORAR"
                  className={`relative min-h-[40px] border px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                    isActive
                      ? 'border-[#F59E0B] text-[#050505]'
                      : 'border-[#1F1F23] bg-[#0E0E10] text-[#FDFBF7]/75 hover:border-[#FDFBF7]/40 hover:text-[#FDFBF7]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-filter-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 bg-[#F59E0B]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((product) => (
            <MenuCard
              key={product.id}
              product={product}
              onCustomize={onCustomizeProduct}
              onQuickAdd={handleQuickAdd}
              justAdded={recentAddedId === product.id}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
