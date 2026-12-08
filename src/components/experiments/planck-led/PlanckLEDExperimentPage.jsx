import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, PlusCircle, Power, RotateCcw, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { MagicCard } from '../../ui/magic-card';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import { LabMeter } from '../shared/LabMeter';
import { SupplyControl } from '../shared/SupplyControl';
import { LED_SPECS, solveLEDForward } from '../shared/virtualLabPhysics';

const LED_COLORS = [
  { key: 'Red', stroke: '#DC2626' },
  { key: 'Yellow', stroke: '#D97706' },
  { key: 'Green', stroke: '#16A34A' },
  { key: 'Blue', stroke: '#2563EB' },
];

const E_CHARGE = 1.6e-19;
const C_LIGHT = 3e8;
const H_ACTUAL = 6.626e-34;

const createEmptyVITables = () =>
  Object.fromEntries(
    LED_COLORS.map(({ key }) => [
      key,
      Array.from({ length: 4 }, () => ({ v: '', i: '' })),
    ])
  );

const createEmptyThresholdRows = () =>
  LED_COLORS.map(({ key }) => ({
    color: key,
    lambdaNm: '',
    v0: '',
  }));

export default function PlanckLEDExperimentPage({
  bookmarks = [],
  onToggleBookmark,
}) {
  const navigate = useNavigate();
  const experimentId = 'planck-constant-led';
  const isBookmarked = bookmarks.includes(experimentId);

  const [viTables, setViTables] = useState(createEmptyVITables);
  const [thresholdRows, setThresholdRows] = useState(createEmptyThresholdRows);
  const [maxPermissibleError, setMaxPermissibleError] = useState('');

  // Virtual Lab state
  const [activeLED, setActiveLED] = useState('Red');
  const [supplyV, setSupplyV] = useState(0);
  const [isSwitchOn, setIsSwitchOn] = useState(true);

  const activeSpec = LED_SPECS[activeLED];
  const labReading = useMemo(
    () => solveLEDForward(supplyV, activeSpec.lambdaNm, isSwitchOn),
    [supplyV, activeSpec.lambdaNm, isSwitchOn]
  );

  const handleRecordVI = () => {
    setViTables((prev) => {
      const rows = prev[activeLED];
      const emptyIdx = rows.findIndex((r) => r.v === '' && r.i === '');
      const targetIdx = emptyIdx !== -1 ? emptyIdx : rows.length - 1;
      return {
        ...prev,
        [activeLED]: rows.map((r, i) =>
          i === targetIdx
            ? {
                v: labReading.vDiode.toFixed(2),
                i: labReading.currentMa.toFixed(2),
              }
            : r
        ),
      };
    });
  };

  const handleRecordThreshold = () => {
    setThresholdRows((prev) =>
      prev.map((row) =>
        row.color === activeLED
          ? {
              ...row,
              lambdaNm: String(activeSpec.lambdaNm),
              v0: labReading.vDiode.toFixed(2),
            }
          : row
      )
    );
  };

  const handleVIChange = (color, rowIdx, field, value) => {
    setViTables((prev) => ({
      ...prev,
      [color]: prev[color].map((row, idx) =>
        idx === rowIdx ? { ...row, [field]: value } : row
      ),
    }));
  };

  const handleThresholdChange = (rowIdx, field, value) => {
    setThresholdRows((prev) =>
      prev.map((row, idx) => (idx === rowIdx ? { ...row, [field]: value } : row))
    );
  };

  const resetTables = () => {
    setViTables(createEmptyVITables());
    setThresholdRows(createEmptyThresholdRows());
    setMaxPermissibleError('');
  };

  // Computed Table (b) values
  const computedThresholdRows = useMemo(() => {
    return thresholdRows.map((row) => {
      const nm = parseFloat(row.lambdaNm);
      const v0 = parseFloat(row.v0);
      const validLambda = Number.isFinite(nm) && nm > 0;
      const lambdaM = validLambda ? nm * 1e-9 : null;
      const invLambda = lambdaM ? 1 / lambdaM : null;
      return {
        ...row,
        lambdaM,
        invLambda,
        v0Num: Number.isFinite(v0) ? v0 : null,
      };
    });
  }, [thresholdRows]);

  // Best-fit straight line for Graph-2: V0 (Y) vs 1/lambda (X)
  const regression = useMemo(() => {
    const pts = computedThresholdRows
      .filter((r) => r.invLambda !== null && r.v0Num !== null)
      .map((r) => ({ x: r.invLambda, y: r.v0Num, color: r.color }));

    if (pts.length < 2) return { pts, slope: null, intercept: null, hExp: null, errorPct: null };

    const n = pts.length;
    const sumX = pts.reduce((acc, p) => acc + p.x, 0);
    const sumY = pts.reduce((acc, p) => acc + p.y, 0);
    const sumXY = pts.reduce((acc, p) => acc + p.x * p.y, 0);
    const sumXX = pts.reduce((acc, p) => acc + p.x * p.x, 0);

    const denom = n * sumXX - sumX * sumX;
    if (denom === 0) return { pts, slope: null, intercept: null, hExp: null, errorPct: null };

    const slope = (n * sumXY - sumX * sumY) / denom;
    const intercept = (sumY - slope * sumX) / n;
    const hExp = (E_CHARGE / C_LIGHT) * slope;
    const errorPct = (Math.abs(H_ACTUAL - hExp) / H_ACTUAL) * 100;

    return { pts, slope, intercept, hExp, errorPct };
  }, [computedThresholdRows]);

  // Graph-1 points from Table (a)
  const viSeries = useMemo(() => {
    return LED_COLORS.map(({ key, stroke }) => {
      const pts = viTables[key]
        .map((r) => ({ v: parseFloat(r.v), i: parseFloat(r.i) }))
        .filter((p) => Number.isFinite(p.v) && Number.isFinite(p.i))
        .sort((a, b) => a.v - b.v);
      return { key, stroke, pts };
    });
  }, [viTables]);

  const hasAnyVIPoints = viSeries.some((s) => s.pts.length > 0);
  const maxV = Math.max(4, ...viSeries.flatMap((s) => s.pts.map((p) => p.v)));
  const maxI = Math.max(20, ...viSeries.flatMap((s) => s.pts.map((p) => p.i)));

  return (
    <div className="pt-20 sm:pt-28 pb-10 sm:pb-16 max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/experiments')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#77766F] hover:text-[#15161A] dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Experiments</span>
        </button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onToggleBookmark?.(experimentId)}
          className="rounded-full text-xs cursor-pointer"
        >
          <Bookmark className={`w-3.5 h-3.5 mr-1.5 ${isBookmarked ? 'fill-current text-[#3569FF]' : ''}`} />
          <span>{isBookmarked ? 'Saved' : 'Save'}</span>
        </Button>
      </div>

      {/* Title */}
      <div className="space-y-2 pb-4 border-b border-black/10 dark:border-white/10">
        <Badge
          variant="secondary"
          className="rounded-full px-3 py-0.5 text-[11px] font-scientific-mono bg-[#3569FF]/10 text-[#3569FF] border border-[#3569FF]/20"
        >
          EXPERIMENT NO. 10
        </Badge>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
          DETERMINATION OF PLANCK&apos;S CONSTANT USING LEDs
        </h1>
      </div>

      {/* AIM & APPARATUS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              AIM
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
            Determination of Planck&apos;s constant using LEDs.
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              APPARATUS
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
            Set of LEDs of different colors (Red, Yellow, Green, Blue), variable DC power supply (0–30 V),
            voltmeter, milliammeter, 1 kΩ safety resistor, connecting wires / patch cords and breadboard.
          </CardContent>
        </Card>
      </div>

      {/* THEORY / WORKING FORMULA */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            THEORY / WORKING FORMULA
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
          <p>
            LED stands for Light-Emitting Diode. When an LED is forward-biased and the bias voltage exceeds
            the threshold / knee voltage (V₀), electrons cross the P-N junction and recombine with holes.
            As a result, energy is released in the form of photons. Mathematically:
          </p>

          <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10 font-scientific-mono text-center space-y-1.5 font-semibold">
            <div>eV₀ = hν</div>
            <div>or, eV₀ = hc / λ</div>
            <div>V₀ = (hc / e) × (1 / λ)</div>
          </div>

          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="font-semibold">Where:</div>
            <div className="grid grid-cols-[64px_1fr] gap-y-1">
              <span className="font-scientific-mono font-semibold">e</span>
              <span>Elementary charge (1.6 × 10⁻¹⁹ C)</span>
              <span className="font-scientific-mono font-semibold">V₀</span>
              <span>Threshold voltage for the LED</span>
              <span className="font-scientific-mono font-semibold">ν</span>
              <span>Frequency of emitted light</span>
              <span className="font-scientific-mono font-semibold">λ</span>
              <span>Wavelength of light</span>
              <span className="font-scientific-mono font-semibold">c</span>
              <span>Speed of light</span>
            </div>
          </div>

          <p>
            So, a plot of V₀ (Y-axis) vs 1/λ (X-axis) should be a straight line with slope hc/e, from which:
          </p>

          <div className="p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10 font-scientific-mono text-center font-semibold">
            h = (e / c) × slope
          </div>
        </CardContent>
      </Card>

      {/* CIRCUIT DIAGRAM */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            CIRCUIT DIAGRAM
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full">
            <svg
              viewBox="0 0 640 240"
              className="w-full h-auto max-w-xl mx-auto text-[#15161A] dark:text-white"
              role="img"
              aria-label="Circuit diagram for Planck's constant using LEDs"
            >
              {/* Main loop */}
              <polyline
                points="60,80 60,180 265,180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <polyline
                points="315,180 560,180 560,80 420,80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line x1="60" y1="80" x2="120" y2="80" stroke="currentColor" strokeWidth="2" />
              <line x1="150" y1="80" x2="195" y2="80" stroke="currentColor" strokeWidth="2" />
              <line x1="255" y1="80" x2="315" y2="80" stroke="currentColor" strokeWidth="2" />
              <line x1="355" y1="80" x2="400" y2="80" stroke="currentColor" strokeWidth="2" />

              {/* Variable DC power supply */}
              <line x1="120" y1="55" x2="120" y2="105" stroke="currentColor" strokeWidth="2.5" />
              <line x1="138" y1="68" x2="138" y2="92" stroke="currentColor" strokeWidth="2.5" />
              <line x1="110" y1="100" x2="152" y2="56" stroke="currentColor" strokeWidth="1.5" />
              <polygon points="152,56 144,59 149,64" fill="currentColor" />
              <text x="128" y="130" textAnchor="middle" fontSize="11" fill="currentColor">
                Variable DC
              </text>
              <text x="128" y="144" textAnchor="middle" fontSize="11" fill="currentColor">
                power supply
              </text>

              {/* 1 kOhm resistor */}
              <polyline
                points="195,80 202,70 212,90 222,70 232,90 242,70 250,90 255,80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <text x="225" y="108" textAnchor="middle" fontSize="11" fill="currentColor">
                1 kΩ
              </text>

              {/* LED */}
              <polygon
                points="315,62 315,98 350,80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line x1="350" y1="62" x2="350" y2="98" stroke="currentColor" strokeWidth="2.5" />
              {/* Emitted photon arrows */}
              <line x1="328" y1="56" x2="342" y2="42" stroke="currentColor" strokeWidth="1.5" />
              <polygon points="342,42 335,44 340,49" fill="currentColor" />
              <line x1="342" y1="56" x2="356" y2="42" stroke="currentColor" strokeWidth="1.5" />
              <polygon points="356,42 349,44 354,49" fill="currentColor" />
              <text x="332" y="116" textAnchor="middle" fontSize="11" fill="currentColor">
                LED
              </text>

              {/* Voltmeter in parallel across LED */}
              <polyline
                points="290,80 290,145 316,145"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <polyline
                points="350,145 376,145 376,80"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="333" cy="145" r="16" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <text x="333" y="149" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">
                V
              </text>
              <text x="398" y="149" textAnchor="start" fontSize="11" fill="currentColor">
                Voltmeter across LED
              </text>

              {/* Milliammeter in series */}
              <circle cx="420" cy="80" r="18" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <text x="420" y="84" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">
                mA
              </text>
              <text x="420" y="114" textAnchor="middle" fontSize="11" fill="currentColor">
                Milliammeter in series
              </text>

              {/* Switch */}
              <circle cx="265" cy="180" r="3" fill="currentColor" />
              <circle cx="315" cy="180" r="3" fill="currentColor" />
              <line x1="265" y1="180" x2="308" y2="164" stroke="currentColor" strokeWidth="2" />
              <text x="290" y="204" textAnchor="middle" fontSize="11" fill="currentColor">
                Switch
              </text>
            </svg>
          </div>
        </CardContent>
      </Card>

      {/* EXPERIMENTAL PROCEDURE */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            EXPERIMENTAL PROCEDURE
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
            <li>Connect all components as per the circuit diagram.</li>
            <li>Start with the lowest-voltage LED (e.g., Red) and set the supply voltage to zero.</li>
            <li>Slowly increase the voltage in a dim / dark environment.</li>
            <li>Take several V-I readings near the turn-on voltage of the LED.</li>
            <li>Plot V vs I to find the true activation voltage V₀ (threshold) for the Red LED.</li>
            <li>Repeat steps 2 to 5 for Yellow, Green and Blue LEDs.</li>
          </ol>
        </CardContent>
      </Card>

      {/* VIRTUAL LAB WORKBENCH */}
      <MagicCard
        gradientFrom="#3569FF"
        gradientTo="#8055ED"
        gradientColor="#3569FF"
        gradientOpacity={0.07}
        className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs"
      >
        <div className="p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono block">
                VIRTUAL LAB WORKBENCH
              </span>
              <p className="text-xs text-[#77766F] dark:text-[#8E93A2] mt-0.5">
                Adjust the 0–30 V DC supply and record live readings into the observation tables below.
              </p>
            </div>

            <Button
              type="button"
              size="sm"
              variant={isSwitchOn ? 'default' : 'outline'}
              onClick={() => setIsSwitchOn((prev) => !prev)}
              className="rounded-full text-xs cursor-pointer"
            >
              <Power className="w-3.5 h-3.5 mr-1.5" />
              <span>Switch: {isSwitchOn ? 'ON' : 'OFF'}</span>
            </Button>
          </div>

          {/* LED Color Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {LED_COLORS.map(({ key, stroke }) => {
              const selected = activeLED === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveLED(key)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? 'border-[#3569FF] bg-[#3569FF]/10 text-[#15161A] dark:text-white shadow-2xs'
                      : 'border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: stroke }}
                  />
                  <span>{key} ({LED_SPECS[key].lambdaNm} nm)</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Left: Supply Control + Live LED */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-4 p-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-neutral-50/80 dark:bg-[#0D111A]">
                {/* Glowing LED Indicator */}
                <div className="relative flex items-center justify-center w-14 h-14 rounded-xl bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 shrink-0">
                  <div
                    className="w-6 h-6 rounded-full transition-all duration-150"
                    style={{
                      backgroundColor: activeSpec.color,
                      opacity: 0.25 + labReading.brightness * 0.75,
                      boxShadow:
                        labReading.brightness > 0.05
                          ? `0 0 ${10 + labReading.brightness * 22}px ${activeSpec.glow}`
                          : 'none',
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-[#15161A] dark:text-white">
                    {activeLED} LED
                  </div>
                  <div className="text-[11px] text-[#77766F] dark:text-[#8E93A2] font-scientific-mono mt-0.5">
                    {labReading.currentMa > 0.2
                      ? 'Conducting — emitting photons'
                      : isSwitchOn
                        ? 'Below threshold voltage (V₀)'
                        : 'Circuit switch is OFF'}
                  </div>
                </div>
              </div>

              <SupplyControl
                label="Variable DC Power Supply (0–30 V)"
                value={supplyV}
                min={0}
                max={30}
                step={0.05}
                fineStep={0.1}
                disabled={!isSwitchOn}
                onChange={setSupplyV}
              />
            </div>

            {/* Right: Live Digital Meters & Record Actions */}
            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <LabMeter
                  label="Voltmeter (V)"
                  value={labReading.vDiode.toFixed(2)}
                  unit="V"
                  accent="#3569FF"
                />
                <LabMeter
                  label="Milliammeter"
                  value={labReading.currentMa.toFixed(2)}
                  unit="mA"
                  accent={activeSpec.color}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Button
                  type="button"
                  onClick={handleRecordVI}
                  className="h-10 rounded-xl bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] text-xs font-semibold cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5 mr-1.5" />
                  <span>Record V-I (Table a)</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleRecordThreshold}
                  className="h-10 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#8055ED]" />
                  <span>Set as V₀ (Table b)</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </MagicCard>

      {/* OBSERVATION TABLE */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2 flex flex-row items-center justify-between gap-4">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            OBSERVATION TABLE
          </CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={resetTables}
            className="rounded-full text-xs cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            <span>Clear</span>
          </Button>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Table (a) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#15161A] dark:text-white">
              (a) Forward-bias V-I characteristics of Red, Yellow, Green and Blue LEDs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LED_COLORS.map(({ key }) => (
                <div
                  key={key}
                  className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden"
                >
                  <table className="w-full text-xs">
                    <thead className="bg-neutral-50 dark:bg-white/5 border-b border-black/10 dark:border-white/10">
                      <tr>
                        <th className="px-2.5 py-2 text-left font-bold">{key}</th>
                        <th className="px-2.5 py-2 text-left font-semibold">V (Volts)</th>
                        <th className="px-2.5 py-2 text-left font-semibold">I (mA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {viTables[key].map((row, idx) => (
                        <tr
                          key={idx}
                          className="border-b last:border-b-0 border-black/5 dark:border-white/10"
                        >
                          <td className="px-2.5 py-1.5 font-scientific-mono text-[#77766F]">
                            {idx + 1}
                          </td>
                          <td className="px-1.5 py-1.5">
                            <Input
                              type="number"
                              inputMode="decimal"
                              step="any"
                              value={row.v}
                              onChange={(e) => handleVIChange(key, idx, 'v', e.target.value)}
                              className="h-9 sm:h-7 text-base sm:text-xs px-2 rounded-md"
                            />
                          </td>
                          <td className="px-1.5 py-1.5">
                            <Input
                              type="number"
                              inputMode="decimal"
                              step="any"
                              value={row.i}
                              onChange={(e) => handleVIChange(key, idx, 'i', e.target.value)}
                              className="h-9 sm:h-7 text-base sm:text-xs px-2 rounded-md"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>

          {/* Table (b) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#15161A] dark:text-white">
              (b) Determination of V₀ (Threshold Potential)
            </h3>

            {/* Mobile Card Layout (no horizontal scroll on phones) */}
            <div className="grid grid-cols-1 gap-3 sm:hidden">
              {computedThresholdRows.map((row, idx) => (
                <div
                  key={row.color}
                  className="p-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-neutral-50/70 dark:bg-white/5 space-y-2.5"
                >
                  <div className="font-bold text-sm text-[#15161A] dark:text-white">
                    {row.color} LED
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[#77766F] block">
                        Wavelength λ (nm)
                      </label>
                      <Input
                        type="number"
                        inputMode="decimal"
                        step="any"
                        value={row.lambdaNm}
                        onChange={(e) => handleThresholdChange(idx, 'lambdaNm', e.target.value)}
                        placeholder="nm"
                        className="h-9 text-base rounded-md bg-white dark:bg-[#0D111A]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[#77766F] block">
                        V₀ (Threshold) (V)
                      </label>
                      <Input
                        type="number"
                        inputMode="decimal"
                        step="any"
                        value={row.v0}
                        onChange={(e) => handleThresholdChange(idx, 'v0', e.target.value)}
                        placeholder="V"
                        className="h-9 text-base rounded-md bg-white dark:bg-[#0D111A]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-scientific-mono text-[#77766F] dark:text-[#8E93A2]">
                    <div>λ (m): {row.lambdaM ? row.lambdaM.toExponential(3) : '—'}</div>
                    <div>1/λ (m⁻¹): {row.invLambda ? row.invLambda.toExponential(3) : '—'}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop/Tablet Table */}
            <div className="hidden sm:block rounded-xl border border-black/10 dark:border-white/10 overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-neutral-50 dark:bg-white/5 border-b border-black/10 dark:border-white/10">
                  <tr>
                    <th className="px-3 py-2.5 text-left font-semibold">Color of LED</th>
                    <th className="px-3 py-2.5 text-left font-semibold">Wavelength λ (nm)</th>
                    <th className="px-3 py-2.5 text-left font-semibold">λ (m)</th>
                    <th className="px-3 py-2.5 text-left font-semibold">1/λ (m⁻¹)</th>
                    <th className="px-3 py-2.5 text-left font-semibold">V₀ (Threshold) (V)</th>
                  </tr>
                </thead>
                <tbody>
                  {computedThresholdRows.map((row, idx) => (
                    <tr
                      key={row.color}
                      className="border-b last:border-b-0 border-black/5 dark:border-white/10"
                    >
                      <td className="px-3 py-2 font-semibold">{row.color}</td>
                      <td className="px-2 py-1.5">
                        <Input
                          type="number"
                          inputMode="decimal"
                          step="any"
                          value={row.lambdaNm}
                          onChange={(e) => handleThresholdChange(idx, 'lambdaNm', e.target.value)}
                          placeholder="nm"
                          className="h-8 text-xs w-28 rounded-md"
                        />
                      </td>
                      <td className="px-3 py-2 font-scientific-mono text-[#77766F] dark:text-[#8E93A2]">
                        {row.lambdaM ? row.lambdaM.toExponential(3) : '—'}
                      </td>
                      <td className="px-3 py-2 font-scientific-mono text-[#77766F] dark:text-[#8E93A2]">
                        {row.invLambda ? row.invLambda.toExponential(3) : '—'}
                      </td>
                      <td className="px-2 py-1.5">
                        <Input
                          type="number"
                          inputMode="decimal"
                          step="any"
                          value={row.v0}
                          onChange={(e) => handleThresholdChange(idx, 'v0', e.target.value)}
                          placeholder="V"
                          className="h-8 text-xs w-28 rounded-md"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PLOTTING OF GRAPH */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Graph-1 */}
        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              PLOTTING OF GRAPH — Graph-1
            </CardTitle>
            <p className="text-xs text-[#77766F] dark:text-[#8E93A2]">
              (a) V-I characteristics of Red, Yellow, Green and Blue LEDs (plot V along the X-axis and I along the Y-axis).
            </p>
          </CardHeader>
          <CardContent>
            <svg viewBox="0 0 360 220" className="w-full text-[#15161A] dark:text-white">
              {/* Axes */}
              <line x1="48" y1="180" x2="335" y2="180" stroke="currentColor" strokeWidth="1.5" />
              <line x1="48" y1="180" x2="48" y2="20" stroke="currentColor" strokeWidth="1.5" />
              <text x="190" y="206" textAnchor="middle" fontSize="10" fill="currentColor">
                Forward voltage, V (Volts)
              </text>
              <text
                x="14"
                y="100"
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
                transform="rotate(-90 14 100)"
              >
                Forward current I (mA)
              </text>

              {hasAnyVIPoints ? (
                viSeries.map(({ key, stroke, pts }) => {
                  if (pts.length === 0) return null;
                  const coords = pts.map((p) => ({
                    x: 48 + (p.v / maxV) * 270,
                    y: 180 - (p.i / maxI) * 145,
                  }));
                  const d = coords
                    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
                    .join(' ');
                  return (
                    <g key={key}>
                      {coords.length > 1 && (
                        <path d={d} fill="none" stroke={stroke} strokeWidth="2" />
                      )}
                      {coords.map((c, idx) => (
                        <circle key={idx} cx={c.x} cy={c.y} r="3.5" fill={stroke} />
                      ))}
                    </g>
                  );
                })
              ) : (
                <>
                  {/* Illustrative V-I curves from PDF Page 3 */}
                  <path d="M 60 180 Q 100 179 125 45" fill="none" stroke="#DC2626" strokeWidth="2" />
                  <path d="M 85 180 Q 130 179 160 45" fill="none" stroke="#D97706" strokeWidth="2" />
                  <path d="M 110 180 Q 160 179 195 45" fill="none" stroke="#16A34A" strokeWidth="2" />
                  <path d="M 145 180 Q 200 179 235 45" fill="none" stroke="#2563EB" strokeWidth="2" />
                  <text x="275" y="34" fontSize="9" fill="currentColor" opacity="0.7">
                    Illustrative V-I curves
                  </text>
                </>
              )}
            </svg>
          </CardContent>
        </Card>

        {/* Graph-2 */}
        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              PLOTTING OF GRAPH — Graph-2
            </CardTitle>
            <p className="text-xs text-[#77766F] dark:text-[#8E93A2]">
              (b) Plot V₀ (Y-axis) and 1/λ (X-axis), and draw the best-fit straight line.
            </p>
          </CardHeader>
          <CardContent>
            <svg viewBox="0 0 360 220" className="w-full text-[#15161A] dark:text-white">
              <line x1="48" y1="180" x2="335" y2="180" stroke="currentColor" strokeWidth="1.5" />
              <line x1="48" y1="180" x2="48" y2="20" stroke="currentColor" strokeWidth="1.5" />
              <text x="190" y="206" textAnchor="middle" fontSize="10" fill="currentColor">
                1/λ (m⁻¹)
              </text>
              <text
                x="14"
                y="100"
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
                transform="rotate(-90 14 100)"
              >
                V₀ (Threshold)
              </text>

              {regression.pts.length >= 2 && regression.slope !== null ? (
                (() => {
                  const xs = regression.pts.map((p) => p.x);
                  const ys = regression.pts.map((p) => p.y);
                  const minX = Math.min(...xs) * 0.9;
                  const maxX = Math.max(...xs) * 1.05;
                  const minY = Math.min(0, ...ys);
                  const maxY = Math.max(...ys) * 1.15;
                  const mapX = (x) => 48 + ((x - minX) / (maxX - minX || 1)) * 270;
                  const mapY = (y) => 180 - ((y - minY) / (maxY - minY || 1)) * 145;

                  const y1 = regression.slope * minX + regression.intercept;
                  const y2 = regression.slope * maxX + regression.intercept;

                  return (
                    <>
                      <line
                        x1={mapX(minX)}
                        y1={mapY(y1)}
                        x2={mapX(maxX)}
                        y2={mapY(y2)}
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      {regression.pts.map((p) => {
                        const colorObj = LED_COLORS.find((c) => c.key === p.color);
                        return (
                          <circle
                            key={p.color}
                            cx={mapX(p.x)}
                            cy={mapY(p.y)}
                            r="4.5"
                            fill={colorObj?.stroke || '#3569FF'}
                          />
                        );
                      })}
                    </>
                  );
                })()
              ) : (
                <>
                  {/* Illustrative best-fit line from PDF Page 4 */}
                  <line x1="75" y1="145" x2="305" y2="52" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="105" cy="133" r="4.5" fill="#DC2626" />
                  <circle cx="155" cy="113" r="4.5" fill="#D97706" />
                  <circle cx="215" cy="88" r="4.5" fill="#16A34A" />
                  <circle cx="280" cy="62" r="4.5" fill="#2563EB" />
                  <text x="210" y="34" fontSize="9" fill="currentColor" opacity="0.7">
                    Slope = ΔV₀ / Δ(1/λ)
                  </text>
                </>
              )}
            </svg>
          </CardContent>
        </Card>
      </div>

      {/* CALCULATION, FINAL RESULT & ERROR CALCULATION */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            CALCULATION, FINAL RESULT &amp; ERROR CALCULATION
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 text-sm text-[#15161A] dark:text-neutral-200">
          <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10 font-scientific-mono space-y-1 text-center">
            <div>Slope = hc / e</div>
            <div className="text-xs text-[#77766F]">OR</div>
            <div className="font-semibold">h = (e / c) × slope J·s</div>
            {regression.slope !== null && (
              <div className="pt-2 text-xs text-[#3569FF]">
                Slope = {regression.slope.toExponential(4)} V·m
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="font-bold text-xs uppercase tracking-wider text-[#77766F] font-scientific-mono">
              FINAL RESULT
            </div>
            <p>
              Experimental value of Planck&apos;s constant (h) is{' '}
              <span className="font-scientific-mono font-bold text-[#3569FF]">
                {regression.hExp !== null ? regression.hExp.toExponential(4) : '__________________'}
              </span>{' '}
              J·s.
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-black/5 dark:border-white/10">
            <div className="font-bold text-xs uppercase tracking-wider text-[#77766F] font-scientific-mono">
              ERROR CALCULATION
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm">Maximum Permissible Error:</span>
              <Input
                type="text"
                inputMode="decimal"
                value={maxPermissibleError}
                onChange={(e) => setMaxPermissibleError(e.target.value)}
                placeholder="Enter value"
                className="h-9 sm:h-8 w-full sm:w-44 text-base sm:text-xs rounded-md"
              />
            </div>

            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10 font-scientific-mono text-xs sm:text-sm text-center">
              Experimental Error (%) = [ |Correct value − Experimental value| / Correct value ] × 100%
              {regression.errorPct !== null && (
                <div className="mt-2 font-bold text-[#3569FF]">
                  Experimental Error = {regression.errorPct.toFixed(2)}%
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
