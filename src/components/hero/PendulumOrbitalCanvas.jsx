import { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const PendulumOrbitalCanvas = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Real-time telemetry state for HUD display
  const [telemetry, setTelemetry] = useState({
    thetaDeg: '11.8°',
    kineticPercent: 44,
    potentialPercent: 56,
    period: '2.320 s',
  });

  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Only enable mouse-following parallax on desktop screens (>= 768px)
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    const handleMouseMove = (e) => {
      if (prefersReducedMotion || !containerRef.current || window.innerWidth < 768) return;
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
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    let clientW = container.clientWidth || 360;
    let clientH = container.clientHeight || 540;

    // Strict 1:1 pixel ratio update to guarantee the sphere is 100% perfectly round (zero oval distortion)
    const updateSize = () => {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      clientW = rect.width;
      clientH = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(clientW * dpr);
      canvas.height = Math.round(clientH * dpr);
    };

    updateSize();

    // Use ResizeObserver for instant, pixel-perfect aspect ratio synchronization
    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    // Particle trails along orbit
    const trail = [];
    const maxTrail = 36;
    let startTime = performance.now();

    const render = (currentTime) => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, clientW, clientH);

      const isMobile = clientW < 640;

      // Pivot position near top
      const pivotX = clientW * (isMobile ? 0.50 : 0.56);
      const pivotY = 16;

      // Long rod length ('dandi') hanging significantly lower down as requested
      const length = clientH * (isMobile ? 0.54 : 0.74);
      const thetaMax = prefersReducedMotion ? 0.10 : (isMobile ? 0.17 : 0.23); // radians ~ 10-13°
      const omega = 1.68; // rad/s for natural, stately pendulum swing with longer wire
      const bobRadius = isMobile ? 32 : 40; // perfectly round spherical bob

      const elapsed = (currentTime - startTime) / 1000;
      const theta = prefersReducedMotion ? 0.09 : thetaMax * Math.cos(omega * elapsed);

      // Spherical Bob position
      const bobX = pivotX + length * Math.sin(theta);
      const bobY = pivotY + length * Math.cos(theta);

      // Add to trail
      if (!prefersReducedMotion) {
        trail.push({ x: bobX, y: bobY });
        if (trail.length > maxTrail) trail.shift();
      }

      // Draw subtle orbital rings / ellipses (surrounding the lower-hanging bob)
      ctx.save();
      ctx.strokeStyle = 'rgba(53, 105, 255, 0.18)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 5]);

      const ellipseCenterX = clientW * (isMobile ? 0.50 : 0.55);
      const ellipseCenterY = clientH * (isMobile ? 0.56 : 0.75);
      const ellipseRadiusX = clientW * (isMobile ? 0.38 : 0.42);
      const ellipseRadiusY = clientH * (isMobile ? 0.18 : 0.22);

      // Orbital ellipse 1 (wide tilted)
      ctx.beginPath();
      ctx.ellipse(ellipseCenterX, ellipseCenterY, ellipseRadiusX, ellipseRadiusY, -Math.PI / 10, 0, Math.PI * 2);
      ctx.stroke();

      // Orbital ellipse 2 (slanted violet)
      ctx.strokeStyle = 'rgba(128, 85, 237, 0.2)';
      ctx.beginPath();
      ctx.ellipse(ellipseCenterX, ellipseCenterY, ellipseRadiusX * 0.85, ellipseRadiusY * 1.25, Math.PI / 7, 0, Math.PI * 2);
      ctx.stroke();

      // Orbital ellipse 3 (inner cyan)
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.22)';
      ctx.beginPath();
      ctx.ellipse(ellipseCenterX * 0.98, ellipseCenterY * 0.98, ellipseRadiusX * 0.65, ellipseRadiusY * 0.8, -Math.PI / 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Draw oscillation arc guide
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(53, 105, 255, 0.24)';
      ctx.lineWidth = 1.4;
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
          ctx.lineWidth = progress * 7;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        }
      }

      // 1. Draw Top Mounting Bracket
      ctx.save();
      ctx.fillStyle = '#15161A';
      ctx.fillRect(pivotX - 16, 0, 32, 6);
      ctx.fillStyle = '#3569FF';
      ctx.fillRect(pivotX - 12, 6, 24, 2);
      ctx.restore();

      // 2. Draw Long Precision Suspension Rod / Wire ('Dandi')
      ctx.save();
      // Outer metallic rod casing
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.strokeStyle = 'rgba(21, 22, 26, 0.75)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Specular highlight line along center of rod
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();

      // 3. Top Pivot Pin & Collar
      ctx.save();
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#15161A';
      ctx.fill();
      ctx.strokeStyle = '#3569FF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // 4. Rod-to-Bob Attachment Fitting Collar
      ctx.save();
      const collarDist = bobRadius;
      const collarX = bobX - Math.sin(theta) * collarDist;
      const collarY = bobY - Math.cos(theta) * collarDist;
      ctx.beginPath();
      ctx.arc(collarX, collarY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#3569FF';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // 5. Ground Shadow on the very bottom floor plane (never touching the bob)
      const groundY = clientH * 0.96;
      const shadowX = bobX;
      const shadowScale = Math.max(0.35, 1 - (groundY - bobY) / 380);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(shadowX, groundY, (isMobile ? 32 : 46) * shadowScale, (isMobile ? 8 : 11) * shadowScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(21, 22, 26, 0.08)';
      ctx.fill();
      ctx.restore();

      // 6. Glowing Aura around the Spherical Bob (100% perfectly round circular gradient)
      const glowGrad = ctx.createRadialGradient(bobX, bobY, bobRadius * 0.7, bobX, bobY, bobRadius * 2.1);
      glowGrad.addColorStop(0, 'rgba(53, 105, 255, 0.32)');
      glowGrad.addColorStop(0.5, 'rgba(128, 85, 237, 0.16)');
      glowGrad.addColorStop(1, 'rgba(53, 105, 255, 0)');
      ctx.save();
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobRadius * 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 7. Metallic Chrome Spherical Bob — EXACT, PERFECT CIRCLE (Zero Oval Distortion)
      const sphereGrad = ctx.createRadialGradient(
        bobX - bobRadius * 0.32,
        bobY - bobRadius * 0.32,
        bobRadius * 0.05,
        bobX,
        bobY,
        bobRadius
      );
      sphereGrad.addColorStop(0, '#FFFFFF');
      sphereGrad.addColorStop(0.2, '#E2E8F0');
      sphereGrad.addColorStop(0.52, '#3569FF');
      sphereGrad.addColorStop(0.82, '#1E293B');
      sphereGrad.addColorStop(1, '#0B0F19');

      ctx.save();
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobRadius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.shadowColor = 'rgba(21, 22, 26, 0.28)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      ctx.fill();
      ctx.restore();

      // 8. Outer Chrome Circular Rim
      ctx.save();
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobRadius - 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // 9. Sharp Specular Glint Reflection on the Sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(bobX - bobRadius * 0.32, bobY - bobRadius * 0.32, bobRadius * 0.22, 0, Math.PI * 2);
      const glintGrad = ctx.createRadialGradient(
        bobX - bobRadius * 0.32,
        bobY - bobRadius * 0.32,
        0,
        bobX - bobRadius * 0.32,
        bobY - bobRadius * 0.32,
        bobRadius * 0.22
      );
      glintGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      glintGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.5)');
      glintGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glintGrad;
      ctx.fill();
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
          period: '2.320 s',
        });
      }

      ctx.restore(); // restore scaling

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[450px] sm:h-[530px] lg:h-[580px] flex items-center justify-center select-none"
      style={{
        transform: `translate3d(${mouseParallax.x * 0.4}px, ${mouseParallax.y * 0.4}px, 0)`,
        transition: 'transform 0.18s ease-out',
      }}
    >
      {/* Living Physics Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full relative z-10 block"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Reference Annotation 1 (Top-Right): "Gravity keeps us together." */}
      <div className="absolute top-8 right-6 z-20 pointer-events-none hidden sm:flex flex-col items-end text-right">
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
      <div className="absolute bottom-10 right-8 z-20 pointer-events-none hidden sm:flex flex-col items-end text-right">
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

      {/* Scientific Telemetry Card Overlay */}
      {/* On mobile: placed at bottom so the swinging chrome bob above is 100% visible and unobstructed */}
      {/* On desktop: placed at top-left, with the long rod and bob hanging low in the open space below */}
      <div className="absolute bottom-2 inset-x-3 sm:bottom-auto sm:inset-x-auto sm:top-4 sm:left-4 z-20 pointer-events-auto max-w-sm sm:max-w-[275px] mx-auto sm:mx-0">
        <div className="bg-white/95 dark:bg-[#141926]/95 backdrop-blur-md p-2.5 sm:p-3.5 rounded-2xl shadow-md border border-black/10 dark:border-white/10 text-xs transition-colors">
          <div className="flex items-center justify-between pb-1.5 mb-1.5 sm:pb-2 sm:mb-2 border-b border-black/5 dark:border-white/10">
            <span className="font-bold text-[#15161A] dark:text-white flex items-center gap-1.5 font-sans text-xs">
              <span className="w-2 h-2 rounded-full bg-[#3569FF] animate-pulse shrink-0" />
              <span className="truncate">Conservation of Energy</span>
            </span>
            <span className="font-scientific-mono text-[10px] text-[#77766F] shrink-0 ml-1">T = 2π√(L/g)</span>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <div>
              <div className="flex justify-between text-[10px] sm:text-[11px] text-[#77766F] dark:text-[#8E93A2] mb-0.5 sm:mb-1 font-scientific-mono">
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
              <div className="flex justify-between text-[10px] sm:text-[11px] text-[#77766F] dark:text-[#8E93A2] mb-0.5 sm:mb-1 font-scientific-mono">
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

            <div className="pt-0.5 sm:pt-1 flex items-center justify-between text-[9px] sm:text-[10px] text-[#77766F] font-scientific-mono">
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
