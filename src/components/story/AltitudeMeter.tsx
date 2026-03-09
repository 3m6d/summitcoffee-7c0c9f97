interface AltitudeMeterProps {
  progress: number; // 0-1
  maxAltitude?: number;
}

const AltitudeMeter = ({ progress, maxAltitude = 1600 }: AltitudeMeterProps) => {
  const altitude = Math.round(progress * maxAltitude);
  const fillHeight = Math.min(100, progress * 100);

  return (
    <div className="fixed left-6 md:left-10 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none transition-opacity duration-700"
      style={{ opacity: progress > 0.01 && progress < 0.95 ? 1 : 0 }}
    >
      {/* Altitude readout */}
      <span className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-1">
        Altitude
      </span>
      <span className="font-display text-2xl md:text-3xl font-bold text-accent tabular-nums">
        {altitude.toLocaleString()}m
      </span>

      {/* Vertical bar */}
      <div className="relative w-[2px] h-32 md:h-48 rounded-full overflow-hidden"
        style={{ backgroundColor: "hsl(var(--muted))" }}
      >
        <div
          className="absolute bottom-0 left-0 w-full rounded-full transition-all duration-300 ease-out"
          style={{
            height: `${fillHeight}%`,
            backgroundColor: "hsl(var(--accent))",
            boxShadow: "0 0 8px hsl(var(--accent) / 0.5)",
          }}
        />
      </div>

      {/* Mountain icon */}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-accent mt-1">
        <path d="M8 2L14 14H2L8 2Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </div>
  );
};

export default AltitudeMeter;
