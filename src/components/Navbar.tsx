import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { api } from '../services/api';
import { useCartStore } from '../store/useCartStore';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const deliveryMethod = useCartStore((state) => state.deliveryMethod);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);

  const totals = api.orders.calculateTotals(items, deliveryMethod);

  const navLinks = [
    { id: 'hero', label: 'Inicio' },
    { id: 'capitulos', label: 'Capítulos' },
    { id: 'menu', label: 'Menú' },
    { id: 'spot', label: 'El Spot' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1F1F23]/80 bg-[#050505]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="font-display text-2xl font-extrabold tracking-tight text-[#FDFBF7] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          CARRITO 10
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FDFBF7]/75"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              data-cursor="EXPLORAR"
              className="relative py-1 transition-colors duration-200 hover:text-[#F59E0B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            data-cursor="PEDIR"
            aria-label={`Abrir pedido (${totals.itemCount} productos)`}
            className="inline-flex min-h-[40px] items-center gap-2.5 border border-[#F59E0B] bg-[#F59E0B] px-4 py-2 text-xs font-bold tracking-[0.08em] text-[#050505] uppercase transition-transform duration-150 hover:bg-[#fbbf24] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pedido</span>
            {totals.itemCount > 0 && (
              <span className="font-mono-tabular bg-[#050505] px-1.5 py-0.5 text-[11px] font-bold text-[#F59E0B]">
                {totals.itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#1F1F23] bg-[#0E0E10] text-[#FDFBF7] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-[#1F1F23] bg-[#050505] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="py-2 text-sm font-medium text-[#FDFBF7]/85 transition-colors hover:text-[#F59E0B] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
