import React, { useEffect, useRef } from 'react';

interface SparklesProps {
  isLit: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
}

const Sparkles: React.FC<SparklesProps> = ({ isLit }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = ['#FFD700', '#FBCFE8', '#FFFFFF', '#F472B6']; // Gold, Pale Pink, White, Rose

    const createParticle = (x: number, y: number, mode: 'flame' | 'ambient'): Particle => {
      const angle = mode === 'flame' 
        ? -Math.PI / 2 + (Math.random() - 0.5) * 0.5 // Upward cone
        : Math.random() * Math.PI * 2; // Random direction

      const speed = mode === 'flame' 
        ? Math.random() * 2 + 1 
        : Math.random() * 0.5;

      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 1,
        alpha: 1,
        decay: Math.random() * 0.01 + 0.005,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.1
      };
    };

    const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      let step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawning Logic
      const flameElement = document.getElementById('candle-flame');
      
      if (isLit && flameElement) {
        const rect = flameElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 3; // Slightly higher than bottom

        // Spawn rapid sparkles from flame
        for (let i = 0; i < 2; i++) {
          particles.current.push(createParticle(centerX, centerY, 'flame'));
        }
      } else if (!isLit) {
        // Spawn gentle ambient sparkles around the center (message area)
        if (Math.random() < 0.1) { // Lower spawn rate
            const margin = 100;
            const x = Math.random() * (canvas.width - margin * 2) + margin;
            const y = Math.random() * (canvas.height / 2) + canvas.height / 4; // Top half mostly
            particles.current.push(createParticle(x, y, 'ambient'));
        }
      }

      // Update & Draw Logic
      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i];
        
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rotation += p.rotationSpeed;

        if (p.alpha <= 0) {
          particles.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        
        // Draw elegant 4-point star
        drawStar(ctx, 0, 0, 4, p.size * 2, p.size / 2);
        
        ctx.restore();
      }

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [isLit]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />;
};

export default Sparkles;