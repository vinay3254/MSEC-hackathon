import React, { useState, useRef, useEffect } from 'react';
import { Download, Share2, Sparkles, Check, Copy, Palette, User, Award, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BadgeGeneratorProps {
  initialName?: string;
  initialTeamName?: string;
  initialCollege?: string;
  initialRole?: string;
  initialCategory?: 'Software' | 'Hardware';
  initialTeamId?: string;
}

export const BadgeGenerator: React.FC<BadgeGeneratorProps> = ({
  initialName = 'Priya Sharma',
  initialTeamName = 'NeuralTracks',
  initialCollege = 'IIT Madras',
  initialRole = 'Team Leader',
  initialCategory = 'Software',
  initialTeamId = 'SIH2026-SW-4891',
}) => {
  const [name, setName] = useState(initialName);
  const [teamName, setTeamName] = useState(initialTeamName);
  const [college, setCollege] = useState(initialCollege);
  const [role, setRole] = useState(initialRole);
  const [category, setCategory] = useState<'Software' | 'Hardware'>(initialCategory);
  const [teamId, setTeamId] = useState(initialTeamId);
  const [theme, setTheme] = useState<'tricolor' | 'cyber' | 'emerald' | 'amber'>('tricolor');
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Redraw canvas whenever state changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High resolution canvas: 800 x 1000
    const width = 800;
    const height = 1000;
    canvas.width = width;
    canvas.height = height;

    // Background themes
    if (theme === 'tricolor') {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.5, '#f8fafc');
      grad.addColorStop(1, '#f1f5f9');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Top Orange highlight
      ctx.fillStyle = 'rgba(249, 115, 22, 0.08)';
      ctx.beginPath();
      ctx.arc(100, 100, 260, 0, Math.PI * 2);
      ctx.fill();

      // Bottom Green highlight
      ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.beginPath();
      ctx.arc(700, 900, 260, 0, Math.PI * 2);
      ctx.fill();

      // Tricolor top border accent
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(40, 40, width - 80, 8);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(40, 48, width - 80, 4);
      ctx.fillStyle = '#059669';
      ctx.fillRect(40, 52, width - 80, 8);
    } else if (theme === 'cyber') {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#f8fafc');
      grad.addColorStop(0.5, '#eef2ff');
      grad.addColorStop(1, '#e0e7ff');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(99, 102, 241, 0.15)';
      ctx.beginPath();
      ctx.arc(700, 150, 250, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4f46e5';
      ctx.fillRect(40, 40, width - 80, 12);
    } else if (theme === 'emerald') {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#f0fdf4');
      grad.addColorStop(0.5, '#dcfce7');
      grad.addColorStop(1, '#f0fdf4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#059669';
      ctx.fillRect(40, 40, width - 80, 12);
    } else {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#fffbeb');
      grad.addColorStop(0.5, '#fef3c7');
      grad.addColorStop(1, '#fffbeb');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#d97706';
      ctx.fillRect(40, 40, width - 80, 12);
    }

    // Outer card border
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    // Inner rounded container
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(70, 90, width - 140, height - 180, 24);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Top Header: Gov / AICTE / SIH
    ctx.fillStyle = '#64748b';
    ctx.font = '600 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MINISTRY OF EDUCATION & AICTE • GOVT. OF INDIA', width / 2, 140);

    // SIH 2026 Big Logo Text
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 42px sans-serif';
    ctx.fillText('SMART INDIA HACKATHON', width / 2, 195);

    // Year Badge Pill
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.roundRect(width / 2 - 80, 215, 160, 36, 18);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 20px sans-serif';
    ctx.fillText('2026 EDITION', width / 2, 240);

    // Participation Ribbon
    ctx.fillStyle = '#0284c7';
    ctx.font = '700 22px sans-serif';
    ctx.fillText('OFFICIAL PARTICIPANT PASS', width / 2, 305);

    // Avatar Circle Frame
    const avatarY = 410;
    ctx.save();
    ctx.beginPath();
    ctx.arc(width / 2, avatarY, 70, 0, Math.PI * 2);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = theme === 'tricolor' ? '#ea580c' : '#4f46e5';
    ctx.stroke();

    // Avatar Initial Icon
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 54px sans-serif';
    const initials = name
      .split(' ')
      .map(n => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() || 'SIH';
    ctx.fillText(initials, width / 2, avatarY + 18);
    ctx.restore();

    // Participant Name
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(name || 'Participant Name', width / 2, 530);

    // Role & Category Pill
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(width / 2 - 190, 555, 380, 42, 21);
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();
    ctx.fillStyle = '#d97706';
    ctx.font = '700 18px sans-serif';
    ctx.fillText(`${role.toUpperCase()} • ${category.toUpperCase()} EDITION`, width / 2, 582);

    // Info Grid Box
    const boxY = 625;
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(110, boxY, width - 220, 160, 16);
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();

    // Team info columns
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748b';
    ctx.font = '600 14px sans-serif';
    ctx.fillText('TEAM NAME', 140, boxY + 40);
    ctx.fillText('INSTITUTION / COLLEGE', 140, boxY + 95);
    ctx.fillText('TEAM ID', 500, boxY + 40);
    ctx.fillText('NATIONAL STATUS', 500, boxY + 95);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(teamName || 'My Team', 140, boxY + 68);

    // College text truncation
    let displayCollege = college || 'Institute of Technology';
    if (displayCollege.length > 28) {
      displayCollege = displayCollege.substring(0, 26) + '...';
    }
    ctx.fillText(displayCollege, 140, boxY + 125);

    ctx.fillStyle = '#0284c7';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(teamId || 'SIH2026-SW-0000', 500, boxY + 68);

    ctx.fillStyle = '#059669';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Verified & Registered', 500, boxY + 125);

    // Footer Security Bar
    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748b';
    ctx.font = '500 13px sans-serif';
    ctx.fillText('INNOVATION • DISRUPTIVE CODE • NATION BUILDING', width / 2, 835);
    ctx.fillText(`Pass Generated via Official SIH 2026 Portal • Timestamp: ${new Date().toLocaleDateString('en-IN')}`, width / 2, 860);

  }, [name, teamName, college, role, category, teamId, theme]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    const link = document.createElement('a');
    link.download = `SIH2026_Badge_${name.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCopyShareText = () => {
    const text = `🎉 I am excited to share that I am participating in Smart India Hackathon 2026 (SIH 2026) as ${role} for Team "${teamName}" representing ${college}! 🚀🇮🇳\n\n#SIH2026 #SmartIndiaHackathon #AICTE #Innovation #MakeInIndia`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
        {/* Controls Column */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Social Badge & ID Pass Generator
            </div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">
              "I'm Participating in SIH 2026" Badge
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Customize your official hackathon badge to share on LinkedIn, Twitter, and your portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Your Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                placeholder="e.g. Priya Sharma"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Team Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
              >
                <option value="Team Leader">Team Leader</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="AI / ML Engineer">AI / ML Engineer</option>
                <option value="Embedded / IoT Engineer">Embedded / IoT Engineer</option>
                <option value="UI / UX Designer">UI / UX Designer</option>
                <option value="Backend Architect">Backend Architect</option>
                <option value="Hardware Specialist">Hardware Specialist</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Team Name</label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                placeholder="e.g. NeuralTracks"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">College / University</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                placeholder="e.g. IIT Madras"
              />
            </div>
          </div>

          {/* Theme Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
              <Palette className="w-3 h-3 text-orange-600" />
              Badge Visual Theme
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'tricolor', label: 'Tricolor Bharat', color: 'from-orange-500 to-emerald-500' },
                { id: 'cyber', label: 'Cyber Indigo', color: 'from-indigo-600 to-blue-500' },
                { id: 'emerald', label: 'Royal Emerald', color: 'from-emerald-600 to-teal-700' },
                { id: 'amber', label: 'Solar Amber', color: 'from-amber-600 to-yellow-600' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id as any)}
                  className={`p-2 rounded-lg border text-[10px] font-bold text-center transition-all ${
                    theme === t.id
                      ? 'border-orange-500 bg-orange-50 text-orange-800 ring-2 ring-orange-200'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className={`w-full h-2 rounded bg-gradient-to-r ${t.color} mb-1`} />
                  <span className="truncate block">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-700 transition-all shadow-md active:scale-95"
            >
              <Download className="w-4 h-4" />
              Download High-Res Badge (PNG)
            </button>

            <button
              onClick={handleCopyShareText}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Social Post'}</span>
            </button>
          </div>
        </div>

        {/* Live Canvas Preview Column */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          <div className="relative max-w-[340px] sm:max-w-[380px] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block rounded-2xl"
              style={{ maxHeight: '480px', objectFit: 'contain' }}
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-2 text-center">
            Rendered at 800x1000px 300DPI • Ready for LinkedIn & Social Feeds
          </p>
        </div>
      </div>
    </div>
  );
};
