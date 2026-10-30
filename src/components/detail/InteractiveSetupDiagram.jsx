import { useState } from 'react';
import { GlassPanel } from '../glass/GlassPanel';

export const InteractiveSetupDiagram = ({ schematicType }) => {
  const [activeHotspot, setActiveHotspot] = useState(null);

  // Default schematic: Simple Pendulum apparatus
  if (schematicType === 'pendulum' || !schematicType) {
    const hotspots = [
      { id: 'stand', x: 25, y: 15, label: 'Rigid Retort Stand', desc: 'Heavy cast-iron base providing vibrationless vertical support.' },
      { id: 'cork', x: 50, y: 12, label: 'Split Cork Clamp', desc: 'Firmly grips the thread at a definite suspension origin.' },
      { id: 'thread', x: 52, y: 48, label: 'Cotton Thread (L)', desc: 'Inextensible, low-torsion suspension thread measuring effective length L.' },
      { id: 'bob', x: 62, y: 82, label: 'Brass Metallic Bob', desc: 'Dense spherical mass whose center of gravity defines effective pendulum length.' },
      { id: 'arc', x: 44, y: 86, label: 'Oscillation Path (θ ≤ 4°)', desc: 'Small amplitude arc ensuring linear restoring force approximation.' },
    ];

    return (
      <GlassPanel className="p-6 rounded-3xl tactile-card relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#787672] font-scientific-mono">
            Interactive Setup Schematic
          </span>
          <span className="text-[11px] text-[#2563EB] font-semibold">Click markers to inspect components</span>
        </div>

        {/* SVG Diagram Canvas */}
        <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-black/5 dark:bg-black/20 flex items-center justify-center p-4">
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-80 select-none">
            {/* Stand Base */}
            <rect x="70" y="360" width="160" height="16" rx="4" fill="#64748B" />
            {/* Stand Vertical Rod */}
            <rect x="145" y="40" width="10" height="320" fill="#94A3B8" />
            {/* Stand Clamp Arm */}
            <rect x="145" y="45" width="115" height="12" rx="2" fill="#64748B" />
            
            {/* Split Cork Suspension */}
            <rect x="248" y="42" width="24" height="26" rx="3" fill="#D97706" />
            <circle cx="260" cy="55" r="4" fill="#121212" />

            {/* Equilibrium Vertical Dotted Line */}
            <line x1="260" y1="55" x2="260" y2="330" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Displaced String */}
            <line x1="260" y1="55" x2="310" y2="310" stroke="#2563EB" strokeWidth="2.5" />

            {/* Pendulum Bob */}
            <circle cx="310" cy="310" r="22" fill="url(#bobGradient)" filter="drop-shadow(0 6px 8px rgba(0,0,0,0.2))" />
            <circle cx="304" cy="304" r="5" fill="#FFFFFF" opacity="0.6" />

            {/* Oscillation Arc */}
            <path d="M 210,310 Q 260,330 310,310" fill="none" stroke="#7C3AED" strokeWidth="2" strokeDasharray="3 3" />

            {/* Length Dimension Annotations */}
            <line x1="230" y1="55" x2="230" y2="320" stroke="#787672" strokeWidth="1" />
            <polyline points="226,65 230,55 234,65" fill="none" stroke="#787672" strokeWidth="1" />
            <polyline points="226,310 230,320 234,310" fill="none" stroke="#787672" strokeWidth="1" />
            <text x="210" y="190" fill="#2563EB" fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">L</text>

            <defs>
              <radialGradient id="bobGradient" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="40%" stopColor="#FBBF24" />
                <stop offset="90%" stopColor="#B45309" />
                <stop offset="100%" stopColor="#78350F" />
              </radialGradient>
            </defs>
          </svg>

          {/* Interactive Hotspot Buttons */}
          {hotspots.map((hs) => (
            <button
              key={hs.id}
              type="button"
              onClick={() => setActiveHotspot(activeHotspot?.id === hs.id ? null : hs)}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#121212] dark:bg-white text-white dark:text-[#121212] flex items-center justify-center text-xs font-bold shadow-md hover:scale-125 transition-transform animate-pulse cursor-pointer"
              title={hs.label}
            >
              +
            </button>
          ))}
        </div>

        {/* Hotspot Description Callout Banner */}
        {activeHotspot && (
          <div className="mt-4 p-4 rounded-2xl bg-white dark:bg-[#1E1E1C] border border-black/10 dark:border-white/10 text-xs shadow-2xs">
            <h5 className="font-bold text-[#2563EB] mb-1 font-scientific-mono">
              {activeHotspot.label}
            </h5>
            <p className="text-[#121212] dark:text-white leading-relaxed">
              {activeHotspot.desc}
            </p>
          </div>
        )}
      </GlassPanel>
    );
  }

  // Refraction Glass Slab schematic
  return (
    <GlassPanel className="p-6 rounded-3xl tactile-card">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#787672] font-scientific-mono">
          Refraction Ray Trace Diagram
        </span>
      </div>

      <div className="w-full h-80 rounded-2xl bg-black/5 dark:bg-black/20 flex items-center justify-center p-4">
        <svg viewBox="0 0 500 360" className="w-full h-full max-h-72 select-none">
          {/* Glass Slab */}
          <rect x="100" y="100" width="300" height="160" rx="4" fill="#38BDF8" fillOpacity="0.15" stroke="#38BDF8" strokeWidth="2" />
          <text x="110" y="125" fill="#0284C7" fontSize="12" fontFamily="JetBrains Mono">Glass Slab (n ≈ 1.5)</text>

          {/* Incident Normal */}
          <line x1="200" y1="40" x2="200" y2="160" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="205" y="60" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">Normal N₁</text>

          {/* Incident Ray */}
          <line x1="120" y1="45" x2="200" y2="100" stroke="#EF4444" strokeWidth="2.5" />
          <text x="125" y="70" fill="#EF4444" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Incident Ray (i)</text>

          {/* Refracted Ray */}
          <line x1="200" y1="100" x2="260" y2="260" stroke="#2563EB" strokeWidth="2.5" />
          <text x="235" y="180" fill="#2563EB" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Refracted (r)</text>

          {/* Emergent Normal */}
          <line x1="260" y1="200" x2="260" y2="320" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Emergent Ray */}
          <line x1="260" y1="260" x2="340" y2="315" stroke="#10B981" strokeWidth="2.5" />
          <text x="290" y="310" fill="#10B981" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Emergent Ray (e = i)</text>

          {/* Lateral Shift d */}
          <line x1="340" y1="315" x2="315" y2="350" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="325" y="340" fill="#F59E0B" fontSize="11" fontFamily="JetBrains Mono">d (Shift)</text>
        </svg>
      </div>
    </GlassPanel>
  );
};
