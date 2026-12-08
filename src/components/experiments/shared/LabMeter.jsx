export function LabMeter({ label, value, unit, accent = '#3569FF' }) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 bg-neutral-50 dark:bg-[#0D111A] p-3.5 flex flex-col justify-between gap-1">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#77766F] dark:text-[#8E93A2] font-scientific-mono">
          {label}
        </span>
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: accent }}
        />
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-scientific-mono tabular-nums text-[#15161A] dark:text-white">
          {value}
        </span>
        <span className="text-xs font-semibold font-scientific-mono text-[#77766F] dark:text-[#8E93A2]">
          {unit}
        </span>
      </div>
    </div>
  );
}
