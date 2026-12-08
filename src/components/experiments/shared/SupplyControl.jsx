import { Minus, Plus } from 'lucide-react';
import { Button } from '../../ui/button';

export function SupplyControl({
  label = 'DC Power Supply',
  value,
  min = 0,
  max = 30,
  step = 0.05,
  fineStep = 0.1,
  disabled = false,
  onChange,
}) {
  const clamp = (v) => Math.min(max, Math.max(min, Math.round(v * 100) / 100));

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#15161A] dark:text-white">
          {label}
        </span>
        <span className="text-xs font-bold font-scientific-mono tabular-nums text-[#3569FF]">
          {value.toFixed(2)} V
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          disabled={disabled || value <= min}
          onClick={() => onChange(clamp(value - fineStep))}
          aria-label={`Decrease voltage by ${fineStep} V`}
          className="h-10 w-10 sm:h-9 sm:w-9 rounded-xl shrink-0 cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </Button>

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(clamp(parseFloat(e.target.value)))}
          aria-label={label}
          className="w-full accent-[#3569FF] h-2 cursor-pointer disabled:opacity-40"
        />

        <Button
          type="button"
          variant="outline"
          size="icon"
          disabled={disabled || value >= max}
          onClick={() => onChange(clamp(value + fineStep))}
          aria-label={`Increase voltage by ${fineStep} V`}
          className="h-10 w-10 sm:h-9 sm:w-9 rounded-xl shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
