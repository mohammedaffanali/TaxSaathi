export function LogoMark({ size = 36, light = false }: { size?: number; light?: boolean }) {
  return (
    <img
      src="/icon.jpg"
      alt="TaxSaathi"
      width={size}
      height={size}
      style={{
        borderRadius: Math.round(size * 0.28),
        display: 'block',
        flexShrink: 0,
        boxShadow: light
          ? '0 2px 12px rgba(0,0,0,0.35)'
          : '0 2px 8px rgba(11,18,36,0.28)',
      }}
    />
  );
}

export function Logo({ light = false, size = 36 }: { light?: boolean; size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} light={light} />
      <span className={`font-display text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        Tax<span className={light ? 'text-emerald-300' : 'text-emerald-600'}>Saathi</span>
      </span>
    </span>
  );
}
