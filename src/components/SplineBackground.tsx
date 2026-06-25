import { useEffect, useRef } from 'react';

interface SplineBackgroundProps {
  type: 'landing' | 'dashboard';
}

export default function SplineBackground({ type }: SplineBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Handle cursor tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // Set initial middle values
    mouseRef.current.x = window.innerWidth / 2;
    mouseRef.current.y = window.innerHeight / 2;
    mouseRef.current.targetX = window.innerWidth / 2;
    mouseRef.current.targetY = window.innerHeight / 2;

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Canvas Fallback Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Particle field state
    const particlesCount = 85;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseColor: string;
      alpha: number;
    }> = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.2 + 0.8,
        baseColor: i % 3 === 0 ? '192, 193, 255' : i % 3 === 1 ? '173, 198, 255' : '255, 179, 173',
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    // 3D Cube vertices for Landing
    const cubeSize = 140;
    const vertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
    ];
    const faces = [
      [0, 1, 2, 3], // Back
      [4, 5, 6, 7], // Front
      [0, 1, 5, 4], // Bottom
      [2, 3, 7, 6], // Top
      [0, 3, 7, 4], // Left
      [1, 2, 6, 5]  // Right
    ];

    let angleX = 0;
    let angleY = 0;

    const render = () => {
      // Lerp mouse coordinates for organic fluid damping
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Deep space atmospheric dark gradient
      const bgGrad = ctx.createRadialGradient(
        width / 2, height / 2, 50,
        width / 2, height / 2, Math.max(width, height)
      );
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#050a15');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric core light glow following mouse
      const glowGrad = ctx.createRadialGradient(
        mouse.x, mouse.y, 5,
        mouse.x, mouse.y, 350
      );
      glowGrad.addColorStop(0, 'rgba(128, 131, 255, 0.09)');
      glowGrad.addColorStop(0.5, 'rgba(73, 75, 214, 0.03)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      if (type === 'dashboard') {
        // --- PARTICLES ONLY (DASHBOARD) ---
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 260) {
            const force = (260 - dist) / 260;
            p.x += (dx / dist) * force * 0.8;
            p.y += (dy / dist) * force * 0.8;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.baseColor}, ${p.alpha})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx2 = p.x - p2.x;
            const dy2 = p.y - p2.y;
            const d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

            if (d2 < 110) {
              const alpha = (110 - d2) / 110 * 0.12;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(192, 193, 255, ${alpha})`;
              ctx.lineWidth = 0.55;
              ctx.stroke();
            }
          }

          if (dist < 180) {
            const alpha = (180 - dist) / 180 * 0.18;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(128, 131, 255, ${alpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      } else {
        // --- 3D ROTATING CUBE + BACKGROUND PARTICLES (LANDING) ---
        // Render atmospheric floating background stars
        for (let i = 0; i < 40; i++) {
          const p = particles[i];
          p.x += p.vx * 0.5;
          p.y += p.vy * 0.5;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.baseColor}, ${p.alpha * 0.4})`;
          ctx.fill();
        }

        const targetAngleX = (mouse.y - height / 2) * 0.0016;
        const targetAngleY = (mouse.x - width / 2) * 0.0016;
        
        angleX += (targetAngleX - angleX) * 0.05 + 0.0015;
        angleY += (targetAngleY - angleY) * 0.05 + 0.0015;

        const projected: Array<{ x: number; y: number; z: number }> = [];
        const cx = width / 2;
        const cy = height / 2;

        vertices.forEach(([x, y, z]) => {
          let px = x * cubeSize;
          let py = y * cubeSize;
          let pz = z * cubeSize;

          const cosX = Math.cos(angleX);
          const sinX = Math.sin(angleX);
          const y1 = py * cosX - pz * sinX;
          const z1 = py * sinX + pz * cosX;

          const cosY = Math.cos(angleY);
          const sinY = Math.sin(angleY);
          const x2 = px * cosY - z1 * sinY;
          const z2 = px * sinY + z1 * cosY;

          const fov = 380;
          const distance = 420;
          const scale = fov / (distance + z2);
          projected.push({
            x: cx + x2 * scale,
            y: cy + y1 * scale,
            z: z2
          });
        });

        faces.forEach((face, idx) => {
          ctx.beginPath();
          ctx.moveTo(projected[face[0]].x, projected[face[0]].y);
          for (let i = 1; i < 4; i++) {
            ctx.lineTo(projected[face[i]].x, projected[face[i]].y);
          }
          ctx.closePath();

          const faceGrad = ctx.createLinearGradient(
            projected[face[0]].x, projected[face[0]].y,
            projected[face[2]].x, projected[face[2]].y
          );
          
          if (idx % 3 === 0) {
            faceGrad.addColorStop(0, 'rgba(128, 131, 255, 0.08)');
            faceGrad.addColorStop(1, 'rgba(73, 75, 214, 0.03)');
          } else if (idx % 3 === 1) {
            faceGrad.addColorStop(0, 'rgba(173, 198, 255, 0.06)');
            faceGrad.addColorStop(1, 'rgba(5, 102, 217, 0.02)');
          } else {
            faceGrad.addColorStop(0, 'rgba(255, 179, 173, 0.06)');
            faceGrad.addColorStop(1, 'rgba(255, 84, 81, 0.01)');
          }

          ctx.fillStyle = faceGrad;
          ctx.fill();

          ctx.strokeStyle = idx % 2 === 0 ? 'rgba(128, 131, 255, 0.35)' : 'rgba(173, 198, 255, 0.25)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        });

        projected.forEach((p, idx) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, idx % 2 === 0 ? 3 : 2, 0, Math.PI * 2);
          ctx.fillStyle = idx % 2 === 0 ? '#c0c1ff' : '#ffdad7';
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#8083ff';
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [type]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        id="shader-canvas"
        className="absolute inset-0 w-full h-full block object-cover"
      />
    </div>
  );
}
