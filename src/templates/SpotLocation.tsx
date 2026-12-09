import { ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { api } from '../services/api';

interface SpotLocationProps {
  onNavigate: (sectionId: string) => void;
}

export function SpotLocation({ onNavigate }: SpotLocationProps) {
  const spot = api.spot.getLocationInfo();
  const reviews = api.spot.getReviews();
  const status = api.spot.getOpenStatus();

  return (
    <section
      id="spot"
      aria-label="El Spot y Reseñas"
      className="bg-[#050505] pt-24 pb-12 px-6"
    >
      <div className="mx-auto max-w-7xl space-y-24">
        {/* Location & Hours Asymmetric Grid */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Schedule, Address & Delivery Zones */}
          <div className="flex flex-col justify-between border border-[#1F1F23] bg-[#0E0E10] p-8 sm:p-10 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#F59E0B] uppercase">
                  El Spot Nocturno
                </p>
                <h2 className="mt-2 font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[#FDFBF7] uppercase text-balance">
                  Encuéntranos en la Esquina
                </h2>
              </div>

              <div className="space-y-4 border-t border-[#1F1F23] pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <p className="text-base font-semibold text-[#FDFBF7]">{spot.address}</p>
                    <p className="text-sm text-[#FDFBF7]/65">
                      {spot.neighborhood} · {spot.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <p className="text-base font-semibold text-[#FDFBF7]">
                      {spot.hours.daysLabel} ·{' '}
                      <span className="font-mono-tabular text-[#F59E0B]">
                        {spot.hours.formattedRange}
                      </span>
                    </p>
                    <p className="text-sm text-[#FDFBF7]/65">
                      Estado actual: {status.isOpen ? 'Plancha encendida' : 'Abre a las 19:00 hrs'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery Zones */}
              <div className="border-t border-[#1F1F23] pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FDFBF7]/55 uppercase">
                  Zonas de Despacho Nocturno
                </p>
                <ul className="mt-3 space-y-2.5">
                  {spot.deliveryZones.map((zone) => (
                    <li
                      key={zone.id}
                      className="flex items-center justify-between text-sm text-[#FDFBF7]/85"
                    >
                      <span>{zone.name}</span>
                      <span className="font-mono-tabular text-xs text-[#F59E0B]">
                        {zone.estimatedMinutes}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1F1F23]">
              <a
                href={spot.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="EXPLORAR"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 border border-[#F59E0B] bg-[#F59E0B] px-5 py-3 text-xs font-bold tracking-[0.1em] text-[#050505] uppercase transition-colors hover:bg-[#fbbf24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7]"
              >
                <span>Abrir en Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Stylized Dark Architectural Street Map Card */}
          <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-[#1F1F23] bg-[#0E0E10] p-6 sm:p-8 lg:col-span-7">
            {/* Dark Street Vector Grid of Barrio Italia */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 520"
              className="absolute inset-0 h-full w-full object-cover opacity-90"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="800" height="520" fill="#0A0A0C" />

              {/* Subtle city blocks */}
              <g fill="#111115" stroke="#1F1F23" strokeWidth="1">
                <rect x="40" y="30" width="170" height="110" />
                <rect x="240" y="30" width="180" height="110" />
                <rect x="450" y="30" width="160" height="110" />
                <rect x="640" y="30" width="120" height="110" />

                <rect x="40" y="170" width="170" height="130" />
                <rect x="240" y="170" width="180" height="130" />
                <rect x="450" y="170" width="160" height="130" />
                <rect x="640" y="170" width="120" height="130" />

                <rect x="40" y="330" width="170" height="150" />
                <rect x="240" y="330" width="180" height="150" />
                <rect x="450" y="330" width="160" height="150" />
                <rect x="640" y="330" width="120" height="150" />
              </g>

              {/* Main avenues */}
              <g stroke="#27272D" strokeWidth="10">
                <line x1="0" y1="155" x2="800" y2="155" />
                <line x1="0" y1="315" x2="800" y2="315" />
                <line x1="225" y1="0" x2="225" y2="520" />
                <line x1="435" y1="0" x2="435" y2="520" />
                <line x1="625" y1="0" x2="625" y2="520" />
              </g>

              {/* Highlighted Av. Italia corridor */}
              <line
                x1="435"
                y1="0"
                x2="435"
                y2="520"
                stroke="#F59E0B"
                strokeOpacity="0.4"
                strokeWidth="3"
                strokeDasharray="8 6"
              />

              {/* Street Labels */}
              <g
                fill="#FDFBF7"
                fillOpacity="0.35"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2"
              >
                <text x="60" y="148">AV. SANTA ISABEL</text>
                <text x="60" y="308">AV. CAUPOLICÁN</text>
                <text x="448" y="88">AV. ITALIA</text>
                <text x="238" y="88">AV. CONDELL</text>
                <text x="638" y="88">AV. SALVADOR</text>
              </g>

              {/* Carrito 10 Location Marker */}
              <g transform="translate(435, 245)">
                <circle r="44" fill="#F59E0B" fillOpacity="0.08" stroke="#F59E0B" strokeOpacity="0.35" />
                <circle r="18" fill="#F59E0B" fillOpacity="0.2" />
                <circle r="7" fill="#F59E0B" />
              </g>
            </svg>

            {/* Top Map Metadata */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-tabular bg-[#050505]/90 px-3 py-1.5 text-xs text-[#FDFBF7]/80 border border-[#1F1F23]">
                {spot.coordinatesLabel}
              </span>
              <span className="bg-[#050505]/90 px-3 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#F59E0B] uppercase border border-[#1F1F23]">
                Metro Santa Isabel · 4 min a pie
              </span>
            </div>

            {/* Bottom Pin Callout */}
            <div className="relative z-10 mt-auto max-w-sm border border-[#1F1F23] bg-[#050505]/95 p-5 backdrop-blur-sm">
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#FDFBF7] uppercase">
                CARRITO 10 · BARRIO ITALIA
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#FDFBF7]/70">
                Retiro directo en ventana sin fila y mesas exteriores calefaccionadas hasta el cierre.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Customer Reviews Adjacent to Location Proof */}
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1F1F23] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#F59E0B] uppercase">
                Voces de Madrugada
              </p>
              <h3 className="mt-1 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#FDFBF7] uppercase">
                Lo que dicen tras el último bocado
              </h3>
            </div>
            <p className="font-mono-tabular text-xs text-[#FDFBF7]/55 uppercase">
              4.9 / 5.0 · +1.200 pedidos nocturnos
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between border border-[#1F1F23] bg-[#0E0E10] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[#F59E0B]" aria-label={`${review.rating} de 5 estrellas`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-[#F59E0B]" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium tracking-[0.08em] text-[#FDFBF7]/50 uppercase">
                      {review.neighborhood}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#FDFBF7]/85">
                    “{review.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#1F1F23] pt-4">
                  <p className="text-sm font-semibold text-[#FDFBF7]">{review.authorName}</p>
                  <p className="text-xs text-[#FDFBF7]/55">{review.authorRole}</p>
                  <p className="mt-1.5 text-xs font-medium text-[#F59E0B]">
                    Pidió: {review.orderedItem}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#1F1F23] pt-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-4xl font-extrabold tracking-tight text-[#FDFBF7] uppercase">
                CARRITO 10
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#FDFBF7]/65">
                Comida callejera gourmet nocturna en Santiago de Chile. Carne madurada a la plancha, pan brioche propio y sabor sin concesiones.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FDFBF7]/45 uppercase">
                Navegación
              </p>
              <ul className="space-y-2 text-[#FDFBF7]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('hero')}
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    Inicio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('capitulos')}
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    La Ingeniería del Sabor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    Menú Nocturno
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('spot')}
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    El Spot & Horarios
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FDFBF7]/45 uppercase">
                Contacto & Horario
              </p>
              <p className="text-[#FDFBF7]/80">{spot.address}</p>
              <p className="text-[#FDFBF7]/65">
                {spot.hours.daysLabel} · {spot.hours.formattedRange}
              </p>
              <div className="flex items-center gap-5 pt-2 text-xs font-semibold tracking-[0.08em] uppercase">
                <a
                  href={`https://wa.me/${spot.whatsappPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F59E0B] hover:underline"
                >
                  WhatsApp Directo
                </a>
                <span className="text-[#FDFBF7]/45">{spot.instagramHandle}</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1F1F23] pt-6 text-xs text-[#FDFBF7]/45 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} CARRITO 10 · Santiago, Chile.</p>
            <p>Todos los precios expresados en pesos chilenos (CLP).</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
