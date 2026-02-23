import { useEffect, useRef } from 'react';

/* ── Falling Petals ── */
export function FallingPetals() {
  const petals = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 8,
    size: 8 + Math.random() * 14,
    type: Math.random() > 0.5 ? 'peach' : 'apricot',
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-petal-fall"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            top: '-20px',
          }}
        >
          <svg
            width={p.size}
            height={p.size}
            viewBox="0 0 24 24"
            fill={p.type === 'peach' ? '#FFB7C5' : '#FFD700'}
            opacity={0.8}
          >
            <path d="M12 2C9 2 6 5 6 9c0 4 3 7 6 13 3-6 6-9 6-13 0-4-3-7-6-7z" />
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ── Fireworks Canvas ── */
export function Fireworks() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let fireworks = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = 0.01 + Math.random() * 0.02;
        this.size = 1.5 + Math.random() * 1.5;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.03;
        this.alpha -= this.decay;
      }
      draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class Firework {
      constructor(canvas) {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = 50 + Math.random() * (canvas.height * 0.35);
        this.speed = 3 + Math.random() * 2;
        this.color = ['#ff0000', '#ffd700', '#ff6347', '#ff4500', '#ffaa00', '#ff1493'][
          Math.floor(Math.random() * 6)
        ];
        this.exploded = false;
        this.trail = [];
      }
      update() {
        if (!this.exploded) {
          this.trail.push({ x: this.x, y: this.y });
          if (this.trail.length > 8) this.trail.shift();
          this.y -= this.speed;
          if (this.y <= this.targetY) {
            this.exploded = true;
            for (let i = 0; i < 50; i++) {
              particles.push(new Particle(this.x, this.y, this.color));
            }
          }
        }
      }
      draw(ctx) {
        if (!this.exploded) {
          this.trail.forEach((t, i) => {
            ctx.save();
            ctx.globalAlpha = i / this.trail.length * 0.5;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(t.x, t.y, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    let lastFirework = 0;
    const animate = (time) => {
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (time - lastFirework > 1200 + Math.random() * 2000) {
        fireworks.push(new Firework(canvas));
        lastFirework = time;
      }

      fireworks.forEach((f) => { f.update(); f.draw(ctx); });
      fireworks = fireworks.filter((f) => !f.exploded);
      particles.forEach((p) => { p.update(); p.draw(ctx); });
      particles = particles.filter((p) => p.alpha > 0);

      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

/* ── Horse SVG Decoration ── */
export function HorseDecoration({ className = '' }) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        {/* Stylized horse silhouette */}
        <g transform="translate(30,20) scale(0.7)">
          <path
            d="M160 140 C160 140 155 100 150 90 C145 80 140 60 130 50 C120 40 115 30 100 25 C90 22 80 25 75 30 C70 35 65 30 60 25 C55 20 50 18 45 20 C40 22 38 28 40 35 L45 45 C45 45 35 50 30 60 C25 70 20 85 25 100 C30 115 40 125 50 135 L50 160 L65 160 L65 140 C65 140 80 150 100 150 C120 150 130 145 135 140 L135 160 L150 160 L150 140 C150 140 158 142 160 140Z"
            fill="url(#horseGradient)"
            stroke="#8B0000"
            strokeWidth="2"
          />
          {/* Mane */}
          <path
            d="M100 25 C95 35 90 45 85 50 C90 40 95 30 100 25"
            stroke="#FFD700"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M95 28 C90 40 85 50 80 55"
            stroke="#FFD700"
            strokeWidth="2"
            fill="none"
          />
          {/* Eye */}
          <circle cx="55" cy="35" r="3" fill="#1a1a1a" />
          <circle cx="54" cy="34" r="1" fill="white" />
          {/* Decorative saddle */}
          <path
            d="M90 80 C95 75 110 75 115 80 C115 90 110 95 100 95 C90 95 85 90 90 80Z"
            fill="#FFD700"
            stroke="#DAA520"
            strokeWidth="1.5"
          />
          {/* Tail */}
          <path
            d="M155 95 C165 85 170 90 168 100 C166 110 160 115 155 110"
            stroke="#8B0000"
            strokeWidth="3"
            fill="none"
          />
        </g>
        <defs>
          <linearGradient id="horseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C0392B" />
            <stop offset="100%" stopColor="#8B0000" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ── Lantern SVG ── */
export function Lantern({ className = '', size = 60 }) {
  return (
    <div className={`animate-float ${className}`} style={{ animationDelay: `${Math.random() * 3}s` }}>
      <svg width={size} height={size * 1.6} viewBox="0 0 60 96">
        {/* String */}
        <line x1="30" y1="0" x2="30" y2="15" stroke="#DAA520" strokeWidth="1.5" />
        {/* Top cap */}
        <rect x="20" y="13" width="20" height="5" rx="2" fill="#DAA520" />
        {/* Body */}
        <ellipse cx="30" cy="45" rx="22" ry="30" fill="#e74c3c" opacity="0.9" />
        <ellipse cx="30" cy="45" rx="22" ry="30" fill="url(#lanternGlow)" />
        {/* Ribs */}
        <ellipse cx="30" cy="45" rx="22" ry="30" fill="none" stroke="#DAA520" strokeWidth="0.5" />
        <line x1="30" y1="15" x2="30" y2="75" stroke="#DAA520" strokeWidth="0.5" />
        {/* 福 character */}
        <text x="30" y="50" textAnchor="middle" fill="#FFD700" fontSize="18" fontWeight="bold">
          福
        </text>
        {/* Bottom cap */}
        <rect x="22" y="73" width="16" height="4" rx="2" fill="#DAA520" />
        {/* Tassel */}
        <line x1="30" y1="77" x2="30" y2="90" stroke="#FFD700" strokeWidth="1.5" />
        <circle cx="30" cy="92" r="2.5" fill="#FFD700" />
        <defs>
          <radialGradient id="lanternGlow">
            <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#c0392b" stopOpacity="0.1" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

