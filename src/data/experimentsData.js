/**
 * PHYSICA Data Layer — Real Data Only
 * Populated strictly from user-provided experiment documents.
 */

export const TOPICS = [];

export const EXPERIMENTS_DATA = [
  {
    id: 'planck-constant-led',
    slug: 'planck-constant-led',
    title: "Determination of Planck's Constant Using LEDs",
    topic: 'modern-physics',
    topicLabel: 'Experiment No. 10',
    aim: "Determination of Planck's constant using LEDs.",
    tagline: "Determination of Planck's constant using LEDs.",
    formulas: [
      { equation: 'eV₀ = hν = hc / λ' },
      { equation: 'h = (e / c) × slope' },
    ],
  },
  {
    id: 'pn-junction-diode',
    slug: 'pn-junction-diode',
    title: 'Study of V-I Characteristics of a P-N Junction Diode',
    topic: 'electronics',
    topicLabel: 'Experiment No. 17',
    aim: 'Study of characteristics of a p-n junction diode.',
    tagline: 'Study of characteristics of a p-n junction diode.',
  },
];

export const RESOURCE_GUIDES = [
  {
    id: 'experiment-10-planck-led',
    title: "Experiment No. 10 — Planck's Constant (LEDs)",
    subtitle: "Determination of Planck's constant using LEDs.",
    slug: 'planck-constant-led',
    items: [
      { label: 'Aim', value: "Determination of Planck's constant using LEDs." },
      {
        label: 'Apparatus',
        value:
          'Set of LEDs of different colors (Red, Yellow, Green, Blue), variable DC power supply (0–30 V), voltmeter, milliammeter, 1 kΩ safety resistor, connecting wires / patch cords and breadboard.',
      },
      { label: 'Photon Energy Equation', value: 'eV₀ = hν' },
      { label: 'Wavelength Form', value: 'eV₀ = hc / λ' },
      { label: 'Linear Graph Equation (V₀ vs 1/λ)', value: 'V₀ = (hc / e) × (1 / λ)' },
      { label: 'Elementary Charge (e)', value: '1.6 × 10⁻¹⁹ C' },
      { label: "Planck's Constant from Slope", value: 'h = (e / c) × slope J·s' },
      {
        label: 'Experimental Error (%)',
        value: '[ |Correct value − Experimental value| / Correct value ] × 100%',
      },
    ],
  },
  {
    id: 'experiment-17-pn-junction',
    title: 'Experiment No. 17 — P-N Junction Diode',
    subtitle: 'Study of V-I Characteristics of a P-N Junction Diode.',
    slug: 'pn-junction-diode',
    items: [
      { label: 'Aim', value: 'Study of characteristics of a p-n junction diode.' },
      {
        label: 'Apparatus',
        value:
          'p-n junction diode (or zener diode), regulated DC power supply, 1 kΩ resistor, milliammeter, microammeter, voltmeter, breadboard, connecting wires / patch cords.',
      },
      { label: 'Cut-in Voltage (Si Diode)', value: '0.7 V' },
      { label: 'Cut-in Voltage (Ge Diode)', value: '0.3 V' },
      {
        label: '4-Quadrant Graph Plotting (Fig. 3)',
        value:
          'V_F along +ve x-axis, V_R along -ve x-axis, I_F along +ve y-axis, -I_R along -ve y-axis (1st Quadrant: Forward bias, 3rd Quadrant: Reverse bias).',
      },
      {
        label: 'Result Summary',
        value:
          'In forward bias, diode current is very small below cut-in voltage and rises rapidly after knee region (~0.3 V for Ge). In reverse bias, only reverse saturation current flows before breakdown.',
      },
    ],
  },
];
