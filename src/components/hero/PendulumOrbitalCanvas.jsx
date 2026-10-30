import { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const PendulumOrbitalCanvas = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Real-time telemetry state for HUD display
  const [telemetry, setTelemetry] = useState({
    thetaDeg: '12.4°',
    kineticPercent: 42,
    potentialPercent: 58,
    period: '2.006 s',
  });

  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (prefersReducedMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
      setMouseParallax({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth * window.devicePixelRatio || 520);
    let height = (canvas.height = canvas.parentElement.clientHeight * window.devicePixelRatio || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth * window.devicePixelRatio;
      height = canvas.height = canvas.parentElement.clientHeight * window.devicePixelRatio;
    };

    window.addEventListener('resize', handleResize);

    // Physics parameters
    const length = height * 0.56;
    const thetaMax = prefersReducedMotion ? 0.18 : 0.28; // radians ~ 16°
    const omega = 1.95; // rad/s
    let startTime = performance.now();

    // Particle trails along orbit
    const trail = [];
    const maxTrail = 40;

    const render = (currentTime) => {
      ctx.clearRect(0, 0, width, height);

      const elapsed = (currentTime - startTime) / 1000;
      const theta = prefersReducedMotion ? 0.14 : thetaMax * Math.cos(omega * elapsed);

      // Pivot position at top center
      const pivotX = width * 0.52;
      const pivotY = height * 0.05;

      // Bob position
      const bobX = pivotX + length * Math.sin(theta);
      const bobY = pivotY + length * Math.cos(theta);

      // Add to trail
      if (!prefersReducedMotion) {
        trail.push({ x: bobX, y: bobY });
        if (trail.length > maxTrail) trail.shift();
      }

      // Draw subtle orbital rings / ellipses (matching reference image)
      ctx.save();
      ctx.strokeStyle = 'rgba(53, 105, 255, 0.16)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 5]);

      // Orbital ellipse 1 (wide tilted)
      ctx.beginPath();
      ctx.ellipse(width * 0.54, height * 0.55, width * 0.38, height * 0.22, -Math.PI / 10, 0, Math.PI * 2);
      ctx.stroke();

      // Orbital ellipse 2 (slanted violet)
      ctx.strokeStyle = 'rgba(128, 85, 237, 0.18)';
      ctx.beginPath();
      ctx.ellipse(width * 0.52, height * 0.54, width * 0.32, height * 0.28, Math.PI / 7, 0, Math.PI * 2);
      ctx.stroke();

      // Orbital ellipse 3 (inner cyan)
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
      ctx.beginPath();
      ctx.ellipse(width * 0.50, height * 0.52, width * 0.24, height * 0.18, -Math.PI / 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Draw oscillation arc guide
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(53, 105, 255, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 4]);
      const arcStart = Math.PI / 2 - thetaMax * 1.15;
      const arcEnd = Math.PI / 2 + thetaMax * 1.15;
      ctx.arc(pivotX, pivotY, length, arcStart, arcEnd, false);
      ctx.stroke();
      ctx.restore();

      // Draw motion trail along arc
      if (!prefersReducedMotion && trail.length > 1) {
        for (let i = 0; i < trail.length - 1; i++) {
          const p = trail[i];
          const nextP = trail[i + 1];
          const progress = i / trail.length;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(nextP.x, nextP.y);
          ctx.strokeStyle = `rgba(53, 105, 255, ${progress * 0.35})`;
          ctx.lineWidth = progress * 8;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        }
      }

      // Draw Suspension Wire
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.strokeStyle = 'rgba(21, 22, 26, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      // Draw Pivot Assembly
      ctx.save();
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#15161A';
      ctx.fill();
      ctx.strokeStyle = '#3569FF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Draw Bob Shadow on ground plane
      const groundY = height * 0.94;
      const shadowX = bobX;
      const shadowScale = Math.max(0.4, 1 - (groundY - bobY) / 320);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(shadowX, groundY, 44 * shadowScale, 13 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(21, 22, 26, 0.08)';
      ctx.fill();
      ctx.restore();

      // Draw Metallic Chrome Bob
      const bobRadius = 38;

      // Glow around bob
      const glowGrad = ctx.createRadialGradient(bobX, bobY, bobRadius * 0.6, bobX, bobY, bobRadius * 2.2);
      glowGrad.addColorStop(0, 'rgba(53, 105, 255, 0.28)');
      glowGrad.addColorStop(0.5, 'rgba(128, 85, 237, 0.15)');
      glowGrad.addColorStop(1, 'rgba(53, 105, 255, 0)');
      ctx.save();
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Spherical chrome shading
      const sphereGrad = ctx.createRadialGradient(
        bobX - bobRadius * 0.35,
        bobY - bobRadius * 0.35,
        bobRadius * 0.08,
        bobX,
        bobY,
        bobRadius
      );
      sphereGrad.addColorStop(0, '#FFFFFF');
      sphereGrad.addColorStop(0.2, '#E2E8F0');
      sphereGrad.addColorStop(0.55, '#3569FF');
      sphereGrad.addColorStop(0.85, '#1E293B');
      sphereGrad.addColorStop(1, '#0B0F19');

      ctx.save();
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobRadius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.shadowColor = 'rgba(21, 22, 26, 0.22)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 10;
      ctx.fill();
      ctx.restore();

      // Specular highlight rim
      ctx.save();
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobRadius - 2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Update telemetry
      if (Math.floor(currentTime / 60) % 2 === 0) {
        const thetaDegVal = Math.abs(theta * (180 / Math.PI)).toFixed(1);
        const potentialFrac = Math.min(100, Math.max(5, (1 - Math.cos(theta)) / (1 - Math.cos(thetaMax)) * 100));
        const kineticFrac = Math.max(0, 100 - potentialFrac);

        setTelemetry({
          thetaDeg: `${thetaDegVal}°`,
          kineticPercent: Math.round(kineticFrac),
          potentialPercent: Math.round(potentialFrac),
          period: '2.006 s',
        });
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[420px] flex items-center justify-center select-none"
      style={{
        transform: `translate3d(${mouseParallax.x * 0.4}px, ${mouseParallax.y * 0.4}px, 0)`,
        transition: 'transform 0.18s ease-out',
      }}
    >
      {/* Living Physics Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full relative z-10"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Reference Annotation 1 (Top-Right): "Gravity keeps us together." */}
      <div className="absolute top-10 right-6 z-20 pointer-events-none hidden sm:flex flex-col items-end text-right">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-scientific-mono text-[#77766F] dark:text-[#8E93A2] tracking-wider uppercase">
            Gravity
          </span>
          <span className="w-6 h-px bg-[#77766F]/40" />
        </div>
        <p className="text-xs font-serif italic text-[#15161A] dark:text-[#F3F0E8] mt-0.5">
          keeps us together.
        </p>
      </div>

      {/* Reference Annotation 2 (Bottom-Right): "Every motion tells a story." */}
      <div className="absolute bottom-12 right-8 z-20 pointer-events-none hidden sm:flex flex-col items-end text-right">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-scientific-mono text-[#77766F] dark:text-[#8E93A2] tracking-wider uppercase">
            Kinematics
          </span>
          <span className="w-6 h-px bg-[#77766F]/40" />
        </div>
        <p className="text-xs font-serif italic text-[#15161A] dark:text-[#F3F0E8] mt-0.5">
          Every motion tells a story.
        </p>
      </div>

      {/* Scientific Telemetry Card Overlay (matching reference HUD pill) */}
      <div className="absolute top-4 left-4 z-20 pointer-events-auto">
        <div className="bg-white/90 dark:bg-[#141926]/90 backdrop-blur-md p-3.5 rounded-2xl max-w-xs shadow-md border border-black/10 dark:border-white/10 text-xs">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/5 dark:border-white/10">
            <span className="font-bold text-[#15161A] dark:text-white flex items-center gap-1.5 font-sans">
              <span className="w-2 h-2 rounded-full bg-[#3569FF] animate-pulse" />
              Conservation of Energy
            </span>
            <span className="font-scientific-mono text-[10px] text-[#77766F]">T = 2π√(L/g)</span>
          </div>

          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] text-[#77766F] dark:text-[#8E93A2] mb-1 font-scientific-mono">
                <span>Kinetic Energy (E_k)</span>
                <span className="font-semibold text-[#15161A] dark:text-white">{telemetry.kineticPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#3569FF] transition-all duration-75 rounded-full"
                  style={{ width: `${telemetry.kineticPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[#77766F] dark:text-[#8E93A2] mb-1 font-scientific-mono">
                <span>Potential Energy (E_p)</span>
                <span className="font-semibold text-[#15161A] dark:text-white">{telemetry.potentialPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8055ED] transition-all duration-75 rounded-full"
                  style={{ width: `${telemetry.potentialPercent}%` }}
                />
              </div>
            </div>

            <div className="pt-1 flex items-center justify-between text-[10px] text-[#77766F] font-scientific-mono">
              <span>θ = {telemetry.thetaDeg}</span>
              <span>T = {telemetry.period}</span>
              <span>g = 9.81 m/s²</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
