/**
 * Circuit solver for a diode / LED in series with a 1 kΩ safety resistor.
 * Uses bisection on V_supply = V_diode + I(V_diode) * R for guaranteed stability.
 */

const HC_OVER_E_NM = 1239.84; // (h * c / e) in V·nm

export const LED_SPECS = {
  Red: { lambdaNm: 650, color: '#DC2626', glow: 'rgba(220, 38, 38, 0.55)' },
  Yellow: { lambdaNm: 585, color: '#D97706', glow: 'rgba(217, 119, 6, 0.55)' },
  Green: { lambdaNm: 532, color: '#16A34A', glow: 'rgba(22, 163, 74, 0.55)' },
  Blue: { lambdaNm: 465, color: '#2563EB', glow: 'rgba(37, 99, 235, 0.55)' },
};

export function solveLEDForward(vSupply, lambdaNm, isSwitchOn, seriesR = 1000) {
  if (!isSwitchOn || vSupply <= 0) {
    return { vDiode: 0, currentMa: 0, vThreshold: HC_OVER_E_NM / lambdaNm, brightness: 0 };
  }

  const vThreshold = HC_OVER_E_NM / lambdaNm;
  const vt = 0.055; // steepness factor
  const iAtKnee = 0.0005; // 0.5 mA reference at threshold

  const currentAt = (vd) => {
    const expArg = Math.min(40, (vd - vThreshold) / vt);
    const raw = iAtKnee * Math.exp(expArg);
    // Subtract tiny baseline so I(0) = 0
    const zeroBase = iAtKnee * Math.exp(-vThreshold / vt);
    return Math.max(0, raw - zeroBase);
  };

  let lo = 0;
  let hi = vSupply;
  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi);
    const fMid = mid + currentAt(mid) * seriesR - vSupply;
    if (fMid > 0) hi = mid;
    else lo = mid;
  }

  const vDiode = 0.5 * (lo + hi);
  const currentMa = currentAt(vDiode) * 1000;
  const brightness = Math.min(1, Math.max(0, currentMa / 15));

  return { vDiode, currentMa, vThreshold, brightness };
}

export function solveDiodeBias(vSupply, biasMode, diodeType, isSwitchOn, seriesR = 1000) {
  if (!isSwitchOn || vSupply <= 0) {
    return { vDiode: 0, currentValue: 0, unit: biasMode === 'forward' ? 'mA' : 'µA' };
  }

  if (biasMode === 'forward') {
    const vCutIn = diodeType === 'Ge' ? 0.3 : 0.7;
    const vt = diodeType === 'Ge' ? 0.045 : 0.05;
    const iAtKnee = 0.0008; // 0.8 mA at cut-in

    const currentAt = (vd) => {
      const expArg = Math.min(40, (vd - vCutIn) / vt);
      const raw = iAtKnee * Math.exp(expArg);
      const zeroBase = iAtKnee * Math.exp(-vCutIn / vt);
      return Math.max(0, raw - zeroBase);
    };

    let lo = 0;
    let hi = vSupply;
    for (let i = 0; i < 40; i++) {
      const mid = 0.5 * (lo + hi);
      const fMid = mid + currentAt(mid) * seriesR - vSupply;
      if (fMid > 0) hi = mid;
      else lo = mid;
    }

    const vDiode = 0.5 * (lo + hi);
    const currentMa = currentAt(vDiode) * 1000;
    return { vDiode, currentValue: currentMa, unit: 'mA' };
  }

  // Reverse bias: reverse saturation current in µA range before breakdown
  const iSatUa = diodeType === 'Ge' ? 18 : 2.5;
  const currentUa = iSatUa * (1 - Math.exp(-vSupply / 1.2)) + vSupply * 0.15;
  const vDiode = Math.max(0, vSupply - (currentUa * 1e-6) * seriesR);
  return { vDiode, currentValue: currentUa, unit: 'µA' };
}
