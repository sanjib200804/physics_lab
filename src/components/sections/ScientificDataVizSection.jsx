import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { GlassPanel } from '../glass/GlassPanel';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ScientificDataVizSection = () => {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Wave physics parameters
  const [frequency, setFrequency] = useState(2.0); // Hz
  const [amplitude, setAmplitude] = useState(45); // px
  const [wavelength, setWavelength] = useState(240); // px
  const [mode, setMode] = useState('standing'); // 'standing' | 'traveling'
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    let width = (canvas.width = canvas.parentElement.clientWidth * window.devicePixelRatio || 700);
    let height = (canvas.height = 340 * window.devicePixelRatio);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth * window.devicePixelRatio;
      height = canvas.height = 340 * window.devicePixelRatio;
    };

    window.addEventListener('resize', handleResize);

    let startTime = performance.now();

    const render = (currentTime) => {
      ctx.clearRect(0, 0, width, height);

      const t = isPlaying ? (currentTime - startTime) / 1000 : 0;
      const centerY = height / 2;
      const k = (2 * Math.PI) / (wavelength * (width / 700));
      const omega = 2 * Math.PI * frequency;

      // Draw subtle grid lines
      ctx.save();
      ctx.strokeStyle = 'rgba(119, 131, 154, 0.15)';
      ctx.lineWidth = 1;

      // Equilibrium central axis
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      // Amplitude boundary guides
      ctx.strokeStyle = 'rgba(82, 123, 255, 0.1)';
      ctx.beginPath();
      ctx.moveTo(0, centerY - amplitude * 2);
      ctx.lineTo(width, centerY - amplitude * 2);
      ctx.moveTo(0, centerY + amplitude * 2);
      ctx.lineTo(width, centerY + amplitude * 2);
      ctx.stroke();
      ctx.restore();

      // Calculate and draw wave profile
      ctx.save();
      ctx.beginPath();
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Wave color gradient along stroke
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, '#2563EB');
      grad.addColorStop(0.5, '#7C3AED');
      grad.addColorStop(1, '#10B981');
      ctx.strokeStyle = grad;

      const nodes = [];

      for (let x = 0; x <= width; x += 3) {
        let y;
        if (mode === 'standing') {
          // Standing wave superposition: y(x,t) = 2A * sin(k*x) * cos(omega*t)
          y = centerY - 2 * amplitude * Math.sin(k * x) * Math.cos(omega * t);

          // Detect nodes (where sin(k*x) ≈ 0)
          if (Math.abs(Math.sin(k * x)) < 0.04 && x > 10 && x < width - 10) {
            nodes.push({ x, y: centerY });
          }
        } else {
          // Traveling wave: y(x,t) = A * sin(k*x - omega*t)
          y = centerY - amplitude * Math.sin(k * x - omega * t);
        }

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.restore();

      // Highlight Node markers in standing wave mode
      if (mode === 'standing') {
        ctx.save();
        nodes.forEach((node, i) => {
          if (i % 2 === 0) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#EF4444';
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Node label
            ctx.fillStyle = '#787672';
            ctx.font = '10px JetBrains Mono';
            ctx.fillText('N', node.x - 3, node.y - 12);
          }
        });
        ctx.restore();
      }

      if (isPlaying) {
        animationId = requestAnimationFrame(render);
      }
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [frequency, amplitude, wavelength, mode, isPlaying]);

  return (
    <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Chapter Transition Header (Section D) */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] font-scientific-mono">
            03 / DATA VISUALIZATION
          </span>
          <div className="h-px bg-black/10 dark:bg-white/10 flex-1" />
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121212] dark:text-white font-sans tracking-tight">
          Interactive Harmonic Wave Laboratory
        </h2>
        <p className="text-sm sm:text-base text-[#4A4A48] dark:text-[#B8B6B0] mt-2">
          Real-time computational simulation of acoustic wave superposition, nodes, and boundary reflections.
        </p>
      </div>

      {/* Main Interactive Laboratory Surface */}
      <GlassPanel className="p-6 sm:p-8 rounded-3xl tactile-card overflow-hidden">
        
        {/* Top Control Bar & Mode Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-3 rounded-2xl bg-[#121212] dark:bg-white text-white dark:text-[#121212] hover:opacity-90 transition-all shadow-sm flex items-center gap-2 text-xs font-semibold cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Freeze Time' : 'Run Oscillation'}</span>
            </button>

            <div className="inline-flex p-1 rounded-2xl bg-black/5 dark:bg-white/10 text-xs font-medium">
              <button
                type="button"
                onClick={() => setMode('standing')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  mode === 'standing'
                    ? 'bg-white dark:bg-[#1E1E1C] text-[#2563EB] dark:text-white font-semibold shadow-2xs'
                    : 'text-[#787672] hover:text-[#121212] dark:hover:text-white'
                }`}
              >
                Standing Wave (Superposition)
              </button>
              <button
                type="button"
                onClick={() => setMode('traveling')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  mode === 'traveling'
                    ? 'bg-white dark:bg-[#1E1E1C] text-[#2563EB] dark:text-white font-semibold shadow-2xs'
                    : 'text-[#787672] hover:text-[#121212] dark:hover:text-white'
                }`}
              >
                Traveling Wave
              </button>
            </div>
          </div>

          <div className="font-scientific-mono text-xs text-[#2563EB] px-3.5 py-1.5 rounded-xl bg-[#2563EB]/10 font-bold">
            {mode === 'standing'
              ? 'y(x,t) = 2A · sin(kx) · cos(ωt)'
              : 'y(x,t) = A · sin(kx - ωt)'}
          </div>
        </div>

        {/* Dynamic Canvas Plot */}
        <div className="relative w-full h-[320px] my-4 rounded-2xl bg-black/5 dark:bg-black/30 overflow-hidden flex items-center justify-center">
          <canvas ref={canvasRef} className="w-full h-full" />
          
          {/* Real-time Telemetry Overlay */}
          <div className="absolute top-4 right-4 bg-white/90 dark:bg-[#1E1E1C]/90 px-3 py-1.5 rounded-full text-[10px] font-scientific-mono text-[#787672] flex items-center gap-3 border border-black/10 dark:border-white/10 shadow-2xs">
            <span>v = f·λ = {(frequency * (wavelength / 100)).toFixed(1)} m/s</span>
            <span>ω = {(2 * Math.PI * frequency).toFixed(1)} rad/s</span>
          </div>
        </div>

        {/* Real-Time Parameter Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          {/* Frequency Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-[#121212] dark:text-white font-scientific-mono">
              <span>Frequency (f)</span>
              <span className="text-[#2563EB]">{frequency.toFixed(1)} Hz</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="4.0"
              step="0.1"
              value={frequency}
              onChange={(e) => setFrequency(parseFloat(e.target.value))}
              className="w-full accent-[#2563EB] cursor-pointer"
            />
            <span className="text-[10px] text-[#787672] block">Determines oscillation cadence</span>
          </div>

          {/* Amplitude Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-[#121212] dark:text-white font-scientific-mono">
              <span>Amplitude (A)</span>
              <span className="text-[#2563EB]">{amplitude} px</span>
            </div>
            <input
              type="range"
              min="15"
              max="70"
              step="1"
              value={amplitude}
              onChange={(e) => setAmplitude(parseInt(e.target.value))}
              className="w-full accent-[#2563EB] cursor-pointer"
            />
            <span className="text-[10px] text-[#787672] block">Peak displacement from equilibrium</span>
          </div>

          {/* Wavelength Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-[#121212] dark:text-white font-scientific-mono">
              <span>Wavelength (λ)</span>
              <span className="text-[#2563EB]">{wavelength} px</span>
            </div>
            <input
              type="range"
              min="120"
              max="360"
              step="10"
              value={wavelength}
              onChange={(e) => setWavelength(parseInt(e.target.value))}
              className="w-full accent-[#2563EB] cursor-pointer"
            />
            <span className="text-[10px] text-[#787672] block">Spatial distance between crests</span>
          </div>
        </div>

      </GlassPanel>

    </section>
  );
};
