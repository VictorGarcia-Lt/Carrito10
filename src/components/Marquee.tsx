export function Marquee() {
  const items = [
    'CARRITO 10',
    'CULTURA CALLEJERA NOCTURNA',
    'SMASH BURGERS A LA PLANCHA',
    'COMPLETOS DE AUTOR',
    'PAPAS BRAVAS AL FUEGO',
    'LUNES A DOMINGO · 19:00 A 02:00',
    'BARRIO ITALIA · SANTIAGO',
  ];

  const renderTrack = (keyPrefix: string) => (
    <div className="flex items-center gap-8 pr-8">
      {items.map((text, index) => (
        <div key={`${keyPrefix}-${index}`} className="flex items-center gap-8 shrink-0">
          <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.06em] text-[#050505] uppercase whitespace-nowrap">
            {text}
          </span>
          <span className="h-2 w-2 bg-[#050505] rotate-45 shrink-0" aria-hidden="true" />
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Manifiesto nocturno Carrito 10"
      className="relative z-20 overflow-hidden border-y border-[#050505] bg-[#F59E0B] py-3.5"
    >
      <div className="animate-carrito-marquee">
        {renderTrack('track-a')}
        {renderTrack('track-b')}
      </div>
    </section>
  );
}
