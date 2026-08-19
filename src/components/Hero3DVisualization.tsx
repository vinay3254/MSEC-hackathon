import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, MapPin, Cpu, ShieldCheck, Zap, Activity, Users, Radio } from 'lucide-react';

export const Hero3DVisualization: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeNodalIndex, setActiveNodalIndex] = useState(0);

  const nodalCenters = [
    { city: 'IIT Roorkee', state: 'Uttarakhand', theme: 'Hardware & IoT', teams: 45, color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-200' },
    { city: 'NIT Surathkal', state: 'Karnataka', theme: 'Blockchain & Web3', teams: 60, color: 'text-indigo-600', bg: 'bg-indigo-100', border: 'border-indigo-200' },
    { city: 'COEP Pune', state: 'Maharashtra', theme: 'Smart Agriculture', teams: 52, color: 'text-emerald-600', bg: 'bg-emerald-100', border: 'border-emerald-200' },
    { city: 'IIT Delhi', state: 'New Delhi', theme: 'Cyber Security & AI', teams: 75, color: 'text-rose-600', bg: 'bg-rose-100', border: 'border-rose-200' },
    { city: 'Manipal Jaipur', state: 'Rajasthan', theme: 'MedTech / Health', teams: 48, color: 'text-sky-600', bg: 'bg-sky-100', border: 'border-sky-200' },
  ];

  // Rotate through nodal centers periodically
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNodalIndex((prev) => (prev + 1) % nodalCenters.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // 3D Canvas Mesh animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 540);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 420);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // 3D Sphere / Network Points
    const numPoints = 55;
    const points: Array<{ x: number; y: number; z: number; ox: number; oy: number; oz: number; size: number; color: string }> = [];
    const colors = ['#ea580c', '#f59e0b', '#10b981', '#6366f1', '#0284c7'];

    for (let i = 0; i < numPoints; i++) {
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = 2 * Math.PI * Math.random();
      const radius = 130;

      const x = radius * Math.sin(theta) * Math.cos(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(theta);

      points.push({
        x,
        y,
        z,
        ox: x,
        oy: y,
        oz: z,
        size: Math.random() * 2.5 + 1.5,
        color: colors[i % colors.length]
      });
    }

    let angleX = 0;
    let angleY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left - width / 2) * 0.0005;
      mouseY = (e.clientY - rect.top - height / 2) * 0.0005;
    };
    canvas.addEventListener('mousemove', onMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle background grid & glowing concentric rings
      const cx = width / 2;
      const cy = height / 2;

      // Concentric orbital guides
      ctx.save();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 140, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 90, 0, Math.PI * 2);
      ctx.stroke();

      // Pulsing radar sweep
      const time = Date.now() * 0.0015;
      const sweepAngle = time % (Math.PI * 2);
      const sweepGradient = ctx.createRadialGradient(cx, cy, 10, cx, cy, 150);
      sweepGradient.addColorStop(0, 'rgba(234, 88, 12, 0.15)');
      sweepGradient.addColorStop(1, 'rgba(234, 88, 12, 0)');
      ctx.fillStyle = sweepGradient;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 145, sweepAngle, sweepAngle + 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Rotation angles
      angleY += 0.006 + mouseX;
      angleX += 0.003 + mouseY;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Transform 3D coordinates to 2D
      const projected = points.map((p) => {
        // Rotate around Y axis
        let x1 = p.ox * cosY - p.oz * sinY;
        let z1 = p.oz * cosY + p.ox * sinY;

        // Rotate around X axis
        let y1 = p.oy * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.oy * sinX;

        // Perspective projection
        const fov = 340;
        const scale = fov / (fov + z2);
        const px = cx + x1 * scale;
        const py = cy + y1 * scale;
        const alpha = Math.max(0.15, (z2 + 150) / 300);

        return { px, py, scale, z: z2, alpha, size: p.size * scale, color: p.color };
      });

      // Draw connecting lines between nearby points
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 60) {
            const lineAlpha = (1 - dist / 60) * Math.min(p1.alpha, p2.alpha) * 0.4;
            ctx.strokeStyle = `rgba(234, 88, 12, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      projected.sort((a, b) => a.z - b.z);
      projected.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const currentNodal = nodalCenters[activeNodalIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[420px] sm:h-[460px] lg:h-[480px] bg-gradient-to-br from-white via-slate-50 to-orange-50/40 rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden flex flex-col justify-between p-6 group transition-all"
    >
      {/* Background 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-crosshair z-0"
      />

      {/* Top Overlay Badge & Telemetry */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-slate-200/80 pb-3 bg-white/80 backdrop-blur-xs rounded-2xl p-3 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-orange-600" />
            LIVE SIH 2026 NODAL MESH
          </span>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-slate-600">
          <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-800">
            100+ Centers
          </span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200">
            Online
          </span>
        </div>
      </div>

      {/* Floating Center Cards with 3D Depth */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center pointer-events-none">
        <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-2xl max-w-xs sm:max-w-sm w-full space-y-3 pointer-events-auto transform hover:scale-102 transition-transform">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-orange-600" />
              <span className="font-black text-slate-900 text-sm">{currentNodal.city}</span>
            </div>
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${currentNodal.bg} ${currentNodal.color} border ${currentNodal.border}`}>
              {currentNodal.state}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-semibold">Theme:</span>
              <span className="font-bold text-slate-900">{currentNodal.theme}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-semibold">Finalist Teams:</span>
              <span className="font-bold text-orange-600">{currentNodal.teams} Teams Allotted</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
              36-Hour PoC Evaluation
            </span>
            <span className="font-bold text-slate-700">₹1,00,000 Prize</span>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 bg-white/90 backdrop-blur-xs border border-slate-200/80 rounded-2xl p-3 shadow-xs grid grid-cols-3 gap-2 text-center">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Active PS</span>
          <span className="text-xs sm:text-sm font-black text-slate-900">250+ Themes</span>
        </div>
        <div className="border-x border-slate-200">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Innovators</span>
          <span className="text-xs sm:text-sm font-black text-orange-600">500,000+</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Institutions</span>
          <span className="text-xs sm:text-sm font-black text-emerald-700">12,500+</span>
        </div>
      </div>
    </div>
  );
};
