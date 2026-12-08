import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, PlusCircle, Power, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { MagicCard } from '../../ui/magic-card';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import { LabMeter } from '../shared/LabMeter';
import { SupplyControl } from '../shared/SupplyControl';
import { solveDiodeBias } from '../shared/virtualLabPhysics';

const createEmptyRows = () =>
  Array.from({ length: 6 }, () => ({ v: '', i: '' }));

export default function PNJunctionExperimentPage({
  bookmarks = [],
  onToggleBookmark,
}) {
  const navigate = useNavigate();
  const experimentId = 'pn-junction-diode';
  const isBookmarked = bookmarks.includes(experimentId);

  const [forwardRows, setForwardRows] = useState(createEmptyRows);
  const [reverseRows, setReverseRows] = useState(createEmptyRows);

  // Virtual Lab state
  const [biasMode, setBiasMode] = useState('forward'); // 'forward' | 'reverse'
  const [diodeType, setDiodeType] = useState('Ge'); // 'Ge' | 'Si'
  const [supplyV, setSupplyV] = useState(0);
  const [isSwitchOn, setIsSwitchOn] = useState(true);

  const labReading = useMemo(
    () => solveDiodeBias(supplyV, biasMode, diodeType, isSwitchOn),
    [supplyV, biasMode, diodeType, isSwitchOn]
  );

  const handleBiasChange = (nextMode) => {
    setBiasMode(nextMode);
    setSupplyV(0);
  };

  const handleRecordReading = () => {
    const setter = biasMode === 'forward' ? setForwardRows : setReverseRows;
    setter((prev) => {
      const emptyIdx = prev.findIndex((r) => r.v === '' && r.i === '');
      const targetIdx = emptyIdx !== -1 ? emptyIdx : prev.length - 1;
      return prev.map((row, idx) =>
        idx === targetIdx
          ? {
              v: labReading.vDiode.toFixed(2),
              i: labReading.currentValue.toFixed(2),
            }
          : row
      );
    });
  };

  const handleRowChange = (setter, idx, field, value) => {
    setter((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  };

  const resetTables = () => {
    setForwardRows(createEmptyRows());
    setReverseRows(createEmptyRows());
  };

  const forwardPts = useMemo(() => {
    return forwardRows
      .map((r) => ({ v: parseFloat(r.v), i: parseFloat(r.i) }))
      .filter((p) => Number.isFinite(p.v) && Number.isFinite(p.i))
      .sort((a, b) => a.v - b.v);
  }, [forwardRows]);

  const reversePts = useMemo(() => {
    return reverseRows
      .map((r) => ({ v: Math.abs(parseFloat(r.v)), i: Math.abs(parseFloat(r.i)) }))
      .filter((p) => Number.isFinite(p.v) && Number.isFinite(p.i))
      .sort((a, b) => a.v - b.v);
  }, [reverseRows]);

  const hasAnyPoints = forwardPts.length > 0 || reversePts.length > 0;
  const maxVF = Math.max(1, ...forwardPts.map((p) => p.v));
  const maxIF = Math.max(20, ...forwardPts.map((p) => p.i));
  const maxVR = Math.max(10, ...reversePts.map((p) => p.v));
  const maxIR = Math.max(50, ...reversePts.map((p) => p.i));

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
          Experiment No. 17
        </Badge>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
          Study of V-I Characteristics of a P-N Junction Diode
        </h1>
      </div>

      {/* Aim & Apparatus */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              Aim
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
            Study of characteristics of a p-n junction diode.
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              Apparatus
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
            p-n junction diode (or zener diode), regulated DC power supply, 1 kΩ resistor, milliammeter,
            microammeter, voltmeter, breadboard, connecting wires / patch cords.
          </CardContent>
        </Card>
      </div>

      {/* Theory */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            Theory
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
          <p>
            A p-n junction diode is a two-terminal semiconductor device that allows current to flow in only one direction
            (forward bias) and offers very high resistance in the opposite direction (reverse bias).
          </p>

          <div className="space-y-1.5">
            <h3 className="font-bold text-[#15161A] dark:text-white">Forward bias</h3>
            <p>
              A diode is forward biased when positive terminal of supply connected to anode and negative terminal is
              connected to cathode. As the forward voltage increases, the depletion barrier reduces. Initially, the
              current is very small. Once the applied voltage reaches the cut-in voltage, current rises rapidly. For Si
              and Ge diode, the cut-in voltage are usually 0.7 V and 0.3 V respectively.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-[#15161A] dark:text-white">Reverse bias</h3>
            <p>
              A diode is reverse biased when positive terminal of supply connected to cathode and negative terminal
              connected to anode. As the reverse voltage increases, the depletion layer widens, so only a very small
              reverse saturation current flows. Before reverse breakdown, the reverse current remains nearly constant
              and is usually microampere range.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Circuit Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Fig. 1 Forward bias */}
        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              Circuit diagram — Forward bias (Fig. 1)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <svg
              viewBox="0 0 460 190"
              className="w-full text-[#15161A] dark:text-white"
              role="img"
              aria-label="Forward bias circuit diagram (Fig. 1)"
            >
              <polyline points="45,65 45,145 190,145" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <polyline points="235,145 415,145 415,65 322,65" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <line x1="45" y1="65" x2="90" y2="65" stroke="currentColor" strokeWidth="1.8" />
              <line x1="112" y1="65" x2="145" y2="65" stroke="currentColor" strokeWidth="1.8" />
              <line x1="195" y1="65" x2="235" y2="65" stroke="currentColor" strokeWidth="1.8" />
              <line x1="262" y1="65" x2="292" y2="65" stroke="currentColor" strokeWidth="1.8" />

              {/* Variable DC Supply */}
              <text x="82" y="34" fontSize="11" fill="currentColor">+</text>
              <text x="115" y="92" fontSize="11" fill="currentColor">-</text>
              <line x1="90" y1="45" x2="90" y2="85" stroke="currentColor" strokeWidth="2.2" />
              <line x1="104" y1="56" x2="104" y2="74" stroke="currentColor" strokeWidth="2.2" />
              <line x1="82" y1="82" x2="115" y2="46" stroke="currentColor" strokeWidth="1.4" />
              <polygon points="115,46 108,49 112,53" fill="currentColor" />

              {/* 1 kOhm resistor */}
              <polyline
                points="145,65 151,57 159,73 167,57 175,73 183,57 190,73 195,65"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <text x="170" y="45" textAnchor="middle" fontSize="10" fill="currentColor">
                1 kΩ resistor
              </text>

              {/* Forward Diode */}
              <polygon points="235,51 235,79 262,65" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <line x1="262" y1="51" x2="262" y2="79" stroke="currentColor" strokeWidth="2.2" />
              <text x="248" y="96" textAnchor="middle" fontSize="10" fill="currentColor">
                Diode
              </text>

              {/* Voltmeter across Diode */}
              <polyline points="222,65 222,115 235,115" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <polyline points="262,115 275,115 275,65" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="248" cy="115" r="13" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <text x="248" y="119" textAnchor="middle" fontSize="11" fontWeight="bold" fill="currentColor">
                V
              </text>

              {/* Milliammeter mA */}
              <circle cx="307" cy="65" r="15" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <text x="307" y="69" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                mA
              </text>

              {/* Switch */}
              <circle cx="190" cy="145" r="2.5" fill="currentColor" />
              <circle cx="235" cy="145" r="2.5" fill="currentColor" />
              <line x1="190" y1="145" x2="228" y2="132" stroke="currentColor" strokeWidth="1.8" />
              <text x="212" y="168" textAnchor="middle" fontSize="10" fill="currentColor">
                Switch
              </text>
            </svg>
          </CardContent>
        </Card>

        {/* Fig. 2 Reverse bias */}
        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              Circuit diagram — Reverse bias (Fig. 2)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <svg
              viewBox="0 0 460 190"
              className="w-full text-[#15161A] dark:text-white"
              role="img"
              aria-label="Reverse bias circuit diagram (Fig. 2)"
            >
              <polyline points="45,65 45,145 190,145" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <polyline points="235,145 415,145 415,65 322,65" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <line x1="45" y1="65" x2="90" y2="65" stroke="currentColor" strokeWidth="1.8" />
              <line x1="112" y1="65" x2="145" y2="65" stroke="currentColor" strokeWidth="1.8" />
              <line x1="195" y1="65" x2="235" y2="65" stroke="currentColor" strokeWidth="1.8" />
              <line x1="262" y1="65" x2="292" y2="65" stroke="currentColor" strokeWidth="1.8" />

              {/* Variable DC Supply */}
              <text x="82" y="34" fontSize="11" fill="currentColor">+</text>
              <text x="115" y="92" fontSize="11" fill="currentColor">-</text>
              <line x1="90" y1="45" x2="90" y2="85" stroke="currentColor" strokeWidth="2.2" />
              <line x1="104" y1="56" x2="104" y2="74" stroke="currentColor" strokeWidth="2.2" />
              <line x1="82" y1="82" x2="115" y2="46" stroke="currentColor" strokeWidth="1.4" />
              <polygon points="115,46 108,49 112,53" fill="currentColor" />

              {/* 1 kOhm resistor */}
              <polyline
                points="145,65 151,57 159,73 167,57 175,73 183,57 190,73 195,65"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <text x="170" y="45" textAnchor="middle" fontSize="10" fill="currentColor">
                1 kΩ resistor
              </text>

              {/* Reversed Diode */}
              <line x1="235" y1="51" x2="235" y2="79" stroke="currentColor" strokeWidth="2.2" />
              <polygon points="262,51 262,79 235,65" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <text x="248" y="96" textAnchor="middle" fontSize="10" fill="currentColor">
                Diode
              </text>

              {/* Voltmeter across Diode */}
              <polyline points="222,65 222,115 235,115" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <polyline points="262,115 275,115 275,65" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="248" cy="115" r="13" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <text x="248" y="119" textAnchor="middle" fontSize="11" fontWeight="bold" fill="currentColor">
                V
              </text>

              {/* Microammeter uA */}
              <circle cx="307" cy="65" r="15" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <text x="307" y="69" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                µA
              </text>

              {/* Switch */}
              <circle cx="190" cy="145" r="2.5" fill="currentColor" />
              <circle cx="235" cy="145" r="2.5" fill="currentColor" />
              <line x1="190" y1="145" x2="228" y2="132" stroke="currentColor" strokeWidth="1.8" />
              <text x="212" y="168" textAnchor="middle" fontSize="10" fill="currentColor">
                Switch
              </text>
            </svg>
          </CardContent>
        </Card>
      </div>

      {/* Procedure */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            Procedure
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-bold text-[#15161A] dark:text-white">A.) Forward-bias characteristics</h3>
            <ul className="list-disc list-inside space-y-1.5">
              <li>Make circuit as per fig-1.</li>
              <li>Keep DC supply voltage at zero switching on the supply.</li>
              <li>Check diode polarity carefully.</li>
              <li>Increase supply voltage gradually in steps of 0.1 V.</li>
              <li>Take smaller voltage step near knee (cut-in) region, where the current begins increasing rapidly.</li>
              <li>
                Continue until the current reaches a safe value, normally below the rated current of the diode. Note
                forward voltage V<sub>F</sub> and forward current I<sub>F</sub>.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-[#15161A] dark:text-white">B.) Reverse-bias characteristics</h3>
            <ul className="list-disc list-inside space-y-1.5">
              <li>Make circuit as per fig-2.</li>
              <li>Connect a suitable value series resistor to limit reverse current.</li>
              <li>Increase reverse voltage gradually, for example in steps of 0.5 V or 1 V.</li>
              <li>
                Note reverse voltage V<sub>R</sub> and reverse current I<sub>R</sub>.
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Virtual Lab Workbench */}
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
                Switch between Forward (Fig. 1) and Reverse (Fig. 2) bias, adjust voltage, and record readings.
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

          {/* Bias Mode & Diode Type Selectors */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="grid grid-cols-2 gap-2 flex-1">
              <button
                type="button"
                onClick={() => handleBiasChange('forward')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  biasMode === 'forward'
                    ? 'border-[#3569FF] bg-[#3569FF]/10 text-[#15161A] dark:text-white'
                    : 'border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
                }`}
              >
                Forward Bias (Fig. 1)
              </button>
              <button
                type="button"
                onClick={() => handleBiasChange('reverse')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  biasMode === 'reverse'
                    ? 'border-[#8055ED] bg-[#8055ED]/10 text-[#15161A] dark:text-white'
                    : 'border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
                }`}
              >
                Reverse Bias (Fig. 2)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:w-52">
              {['Ge', 'Si'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setDiodeType(type)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    diodeType === type
                      ? 'border-[#15161A] dark:border-white bg-black/5 dark:bg-white/10 text-[#15161A] dark:text-white'
                      : 'border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
                  }`}
                >
                  {type} ({type === 'Ge' ? '0.3 V' : '0.7 V'})
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Left: Supply Control + Junction State */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-neutral-50/80 dark:bg-[#0D111A] flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-[#15161A] dark:text-white">
                    {diodeType} P-N Junction Diode — {biasMode === 'forward' ? 'Forward' : 'Reverse'} Bias
                  </div>
                  <div className="text-[11px] font-scientific-mono text-[#77766F] dark:text-[#8E93A2]">
                    {!isSwitchOn
                      ? 'Circuit switch is OFF'
                      : biasMode === 'forward'
                        ? labReading.vDiode >= (diodeType === 'Ge' ? 0.3 : 0.7)
                          ? 'Depletion barrier reduced — rapid current rise'
                          : 'Below cut-in voltage — minimal current'
                        : 'Depletion layer widened — reverse saturation current'}
                  </div>
                </div>
                <span
                  className={`w-3 h-3 rounded-full shrink-0 ${
                    !isSwitchOn
                      ? 'bg-neutral-400'
                      : biasMode === 'forward' && labReading.currentValue > 0.5
                        ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]'
                        : 'bg-[#3569FF]'
                  }`}
                />
              </div>

              <SupplyControl
                label="Regulated DC Power Supply"
                value={supplyV}
                min={0}
                max={biasMode === 'forward' ? 3 : 30}
                step={biasMode === 'forward' ? 0.05 : 0.5}
                fineStep={biasMode === 'forward' ? 0.1 : 0.5}
                disabled={!isSwitchOn}
                onChange={setSupplyV}
              />
            </div>

            {/* Right: Live Digital Meters & Record Action */}
            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <LabMeter
                  label={biasMode === 'forward' ? 'Voltmeter (V_F)' : 'Voltmeter (V_R)'}
                  value={labReading.vDiode.toFixed(2)}
                  unit="V"
                  accent="#3569FF"
                />
                <LabMeter
                  label={biasMode === 'forward' ? 'Milliammeter (I_F)' : 'Microammeter (I_R)'}
                  value={labReading.currentValue.toFixed(2)}
                  unit={labReading.unit}
                  accent={biasMode === 'forward' ? '#10B981' : '#8055ED'}
                />
              </div>

              <Button
                type="button"
                onClick={handleRecordReading}
                className="w-full h-10 rounded-xl bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] text-xs font-semibold cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5 mr-1.5" />
                <span>
                  Record {biasMode === 'forward' ? 'Forward' : 'Reverse'} Reading
                </span>
              </Button>
            </div>
          </div>
        </div>
      </MagicCard>

      {/* Observation Table */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2 flex flex-row items-center justify-between gap-4">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            Observation Table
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
        <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Forward bias readings */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#15161A] dark:text-white">Forward bias readings</h3>
            <div className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-neutral-50 dark:bg-white/5 border-b border-black/10 dark:border-white/10">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">No. of Obs.</th>
                    <th className="px-3 py-2 text-left font-semibold">
                      Forward Voltage V<sub>F</sub> in Volt
                    </th>
                    <th className="px-3 py-2 text-left font-semibold">
                      Forward Current I<sub>F</sub> in mA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {forwardRows.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-b-0 border-black/5 dark:border-white/10">
                      <td className="px-3 py-1.5 font-scientific-mono text-[#77766F]">{idx + 1}.</td>
                      <td className="px-2 py-1.5">
                        <Input
                          type="number"
                          inputMode="decimal"
                          step="any"
                          value={row.v}
                          onChange={(e) => handleRowChange(setForwardRows, idx, 'v', e.target.value)}
                          className="h-9 sm:h-7 text-base sm:text-xs rounded-md"
                        />
                      </td>
                      <td className="px-2 py-1.5">
                        <Input
                          type="number"
                          inputMode="decimal"
                          step="any"
                          value={row.i}
                          onChange={(e) => handleRowChange(setForwardRows, idx, 'i', e.target.value)}
                          className="h-9 sm:h-7 text-base sm:text-xs rounded-md"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Reverse bias readings */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#15161A] dark:text-white">Reverse bias readings</h3>
            <div className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-neutral-50 dark:bg-white/5 border-b border-black/10 dark:border-white/10">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">No. of Obs.</th>
                    <th className="px-3 py-2 text-left font-semibold">
                      Reverse Voltage V<sub>R</sub> in Volt
                    </th>
                    <th className="px-3 py-2 text-left font-semibold">
                      Reverse Current I<sub>R</sub> in µA or mA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reverseRows.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-b-0 border-black/5 dark:border-white/10">
                      <td className="px-3 py-1.5 font-scientific-mono text-[#77766F]">{idx + 1}.</td>
                      <td className="px-2 py-1.5">
                        <Input
                          type="number"
                          inputMode="decimal"
                          step="any"
                          value={row.v}
                          onChange={(e) => handleRowChange(setReverseRows, idx, 'v', e.target.value)}
                          className="h-9 sm:h-7 text-base sm:text-xs rounded-md"
                        />
                      </td>
                      <td className="px-2 py-1.5">
                        <Input
                          type="number"
                          inputMode="decimal"
                          step="any"
                          value={row.i}
                          onChange={(e) => handleRowChange(setReverseRows, idx, 'i', e.target.value)}
                          className="h-9 sm:h-7 text-base sm:text-xs rounded-md"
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

      {/* Plotting of Graph */}
      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
            Plotting of Graph (Fig. 3)
          </CardTitle>
          <p className="text-xs text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
            After dividing the graph page into 4 Quadrant, V<sub>F</sub> plotted along +ve x-axis, V<sub>R</sub> plotted
            along negative -ve x-axis, I<sub>F</sub> along +ve y-axis and -ve I<sub>R</sub> along -ve y-axis. And finally
            we obtain forward bias in 1st Quadrant and Reverse bias in 3rd Quadrant as per fig-3.
          </p>
        </CardHeader>
        <CardContent>
          <svg
            viewBox="0 0 420 240"
            className="w-full max-w-md mx-auto text-[#15161A] dark:text-white"
            role="img"
            aria-label="4-quadrant V-I characteristics graph (Fig. 3)"
          >
            {/* 4-Quadrant Axes */}
            <line x1="30" y1="120" x2="390" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <line x1="210" y1="20" x2="210" y2="220" stroke="currentColor" strokeWidth="1.5" />

            <text x="396" y="124" fontSize="11" fill="currentColor">V</text>
            <text x="216" y="24" fontSize="11" fill="currentColor">I</text>
            <text x="320" y="138" fontSize="10" fill="currentColor">V_F</text>
            <text x="90" y="138" fontSize="10" fill="currentColor">- V_R</text>
            <text x="218" y="42" fontSize="10" fill="currentColor">I_F</text>
            <text x="218" y="210" fontSize="10" fill="currentColor">- I_R</text>
            <text x="300" y="108" fontSize="10" fill="currentColor">Forward bias</text>
            <text x="80" y="108" fontSize="10" fill="currentColor">Reverse bias</text>

            {hasAnyPoints ? (
              <>
                {forwardPts.length > 0 && (() => {
                  const coords = forwardPts.map((p) => ({
                    x: 210 + (p.v / maxVF) * 160,
                    y: 120 - (p.i / maxIF) * 90,
                  }));
                  const d = coords
                    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
                    .join(' ');
                  return (
                    <g>
                      {coords.length > 1 && <path d={d} fill="none" stroke="#3569FF" strokeWidth="2.2" />}
                      {coords.map((c, idx) => (
                        <circle key={idx} cx={c.x} cy={c.y} r="3.5" fill="#3569FF" />
                      ))}
                    </g>
                  );
                })()}
                {reversePts.length > 0 && (() => {
                  const coords = reversePts.map((p) => ({
                    x: 210 - (p.v / maxVR) * 160,
                    y: 120 + (p.i / maxIR) * 90,
                  }));
                  const d = coords
                    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
                    .join(' ');
                  return (
                    <g>
                      {coords.length > 1 && <path d={d} fill="none" stroke="#8055ED" strokeWidth="2.2" />}
                      {coords.map((c, idx) => (
                        <circle key={idx} cx={c.x} cy={c.y} r="3.5" fill="#8055ED" />
                      ))}
                    </g>
                  );
                })()}
              </>
            ) : (
              <>
                {/* Illustrative Fig-3 Curve */}
                <path d="M 210 120 Q 268 119 298 32" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <path d="M 210 120 Q 150 124 65 132" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <text x="275" y="185" fontSize="9" fill="currentColor" opacity="0.75">
                  Cut-in (knee) voltage
                </text>
              </>
            )}
          </svg>
        </CardContent>
      </Card>

      {/* Result & Precautions and Discussion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              Result
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
            <p>
              The V-I characteristics of p-n junction diode were studied in forward and reverse bias. Findings are as
              follows:
            </p>
            <p>
              In forward bias, the diode current was very small below the cut-in voltage and increased rapidly after the
              knee region.
            </p>
            <p>For a Ge diode, the observed cut-in voltage should be close to 0.3 V.</p>
            <p>In reverse bias, only a reverse saturation current flowed before breakdown.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono">
              Precautions and Discussion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-[#15161A] dark:text-neutral-200 leading-relaxed">
              <li>Verify diode polarity before switching on the supply.</li>
              <li>Begin with supply voltage at zero.</li>
              <li>Use series resistor to limit current and protect the diode.</li>
              <li>Take small voltage increment near knee voltage to locate knee region properly.</li>
              <li>Do not exceed the diode&apos;s maximum forward current rating, which leads to damage the diode.</li>
              <li>Again do not exceed the diode&apos;s reverse breakdown voltage unless instructed.</li>
              <li>Ensure that voltmeter connections are made across the diode, not across the entire circuit.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
