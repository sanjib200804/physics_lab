import { useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';
import { GlassPanel } from '../glass/GlassPanel';

export const InteractiveObservationTable = ({ experiment }) => {
  const { observationTable, id } = experiment;

  // Custom sandbox calculator state for student interactive testing
  const [customLength, setCustomLength] = useState('100.0');
  const [customTime, setCustomTime] = useState('40.10');

  const calculateCustomG = () => {
    const L = parseFloat(customLength) / 100; // cm to m
    const t = parseFloat(customTime);
    if (!L || !t || t <= 0) return null;
    const T = t / 20;
    const g = (4 * Math.PI * Math.PI * L) / (T * T);
    const standard = 9.80665;
    const error = Math.abs(((g - standard) / standard) * 100);
    return {
      period: T.toFixed(3),
      periodSq: (T * T).toFixed(3),
      value: g.toFixed(3),
      error: error.toFixed(2),
    };
  };

  const customResult = calculateCustomG();

  return (
    <div className="space-y-6">
      {/* Official Observation Table */}
      <div className="overflow-x-auto rounded-3xl border border-black/10 dark:border-white/10 tactile-card p-2">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-black/5 dark:bg-white/5 text-[#121212] dark:text-white font-scientific-mono text-[11px] uppercase tracking-wider">
            <tr>
              <th className="p-3.5">#</th>
              {id === 'pendulum-gravity' && (
                <>
                  <th className="p-3.5">Effective Length L (cm)</th>
                  <th className="p-3.5">Time for 20 Osc (s)</th>
                  <th className="p-3.5">Time Period T (s)</th>
                  <th className="p-3.5">T² (s²)</th>
                  <th className="p-3.5">Calculated g (m/s²)</th>
                </>
              )}
              {id === 'refraction-glass-slab' && (
                <>
                  <th className="p-3.5">Angle of Inc (i)</th>
                  <th className="p-3.5">Angle of Refr (r)</th>
                  <th className="p-3.5">sin(i)</th>
                  <th className="p-3.5">sin(r)</th>
                  <th className="p-3.5">Refractive Index n</th>
                  <th className="p-3.5">Lateral Shift (cm)</th>
                </>
              )}
              {id === 'ohms-law-resistance' && (
                <>
                  <th className="p-3.5">Current I (A)</th>
                  <th className="p-3.5">Potential Diff V (V)</th>
                  <th className="p-3.5">Resistance R = V/I (Ω)</th>
                </>
              )}
              {id !== 'pendulum-gravity' &&
                id !== 'refraction-glass-slab' &&
                id !== 'ohms-law-resistance' && (
                  <>
                    <th className="p-3.5">Measurement Parameter</th>
                    <th className="p-3.5">Observed Reading</th>
                    <th className="p-3.5">Calculated Value</th>
                  </>
                )}
            </tr>
          </thead>

          <tbody className="divide-y divide-black/5 dark:divide-white/5 font-scientific-mono text-xs">
            {observationTable.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <td className="p-3.5 font-bold text-[#2563EB]">{row.id}</td>

                {id === 'pendulum-gravity' && (
                  <>
                    <td className="p-3.5 text-[#121212] dark:text-white">{row.length.toFixed(1)}</td>
                    <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">{row.timeMean.toFixed(2)}</td>
                    <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">{row.periodT.toFixed(3)}</td>
                    <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">{row.periodSq.toFixed(3)}</td>
                    <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                      {row.calculatedG.toFixed(3)}
                    </td>
                  </>
                )}

                {id === 'refraction-glass-slab' && (
                  <>
                    <td className="p-3.5 text-[#121212] dark:text-white">{row.angleI}°</td>
                    <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">{row.angleR}°</td>
                    <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">{row.sinI.toFixed(3)}</td>
                    <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">{row.sinR.toFixed(3)}</td>
                    <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                      {row.refractiveIndex.toFixed(3)}
                    </td>
                    <td className="p-3.5 text-[#121212] dark:text-white">{row.lateralShift} cm</td>
                  </>
                )}

                {id === 'ohms-law-resistance' && (
                  <>
                    <td className="p-3.5 text-[#121212] dark:text-white">{row.currentI.toFixed(2)} A</td>
                    <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">{row.voltageV.toFixed(2)} V</td>
                    <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                      {row.calculatedR.toFixed(3)} Ω
                    </td>
                  </>
                )}

                {id !== 'pendulum-gravity' &&
                  id !== 'refraction-glass-slab' &&
                  id !== 'ohms-law-resistance' && (
                    <>
                      <td className="p-3.5 text-[#121212] dark:text-white">
                        {row.config || row.frequencyHz || row.filterColor || 'Record'}
                      </td>
                      <td className="p-3.5 text-[#4A4A48] dark:text-[#B8B6B0]">
                        {row.neutralAxis || row.lengthL1 || row.wavelengthNm || '-'}
                      </td>
                      <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                        {row.earthFieldBH || row.speedV || row.stoppingVolt || '-'}
                      </td>
                    </>
                  )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive Verification Calculator Tool */}
      {id === 'pendulum-gravity' && (
        <GlassPanel className="p-6 rounded-3xl tactile-card">
          <div className="flex items-center gap-2 mb-4">
            <Calculator className="w-4 h-4 text-[#2563EB]" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#121212] dark:text-white font-scientific-mono">
              Live Formula Validation Calculator
            </h4>
          </div>

          <p className="text-xs text-[#4A4A48] dark:text-[#B8B6B0] mb-4">
            Test your own custom lab readings to verify $g = 4\pi^2(L / T^2)$ and compute percentage error:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-[11px] font-scientific-mono text-[#787672] block mb-1">
                Effective Length L (cm)
              </label>
              <input
                type="number"
                step="0.5"
                value={customLength}
                onChange={(e) => setCustomLength(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-scientific-mono text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>

            <div>
              <label className="text-[11px] font-scientific-mono text-[#787672] block mb-1">
                Time for 20 Oscillations (s)
              </label>
              <input
                type="number"
                step="0.05"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-scientific-mono text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
          </div>

          {customResult && (
            <div className="p-4 rounded-2xl bg-[#2563EB]/10 border border-[#2563EB]/20 flex flex-wrap items-center justify-between gap-3 font-scientific-mono text-xs">
              <div>
                <span className="text-[#787672]">Period T = </span>
                <span className="font-bold text-[#121212] dark:text-white">{customResult.period} s</span>
              </div>
              <div>
                <span className="text-[#787672]">Computed g = </span>
                <span className="font-bold text-[#2563EB]">{customResult.value} m/s²</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Error: {customResult.error}%</span>
              </div>
            </div>
          )}
        </GlassPanel>
      )}
    </div>
  );
};
