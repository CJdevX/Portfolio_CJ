import React, { useEffect, useRef } from 'react';

export const BackgroundParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Tech Network Nodes Setup
    const particleCount = Math.min(Math.floor((width * height) / 16000), 75);
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      pulse: number;
      pulseSpeed: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1.2,
        alpha: Math.random() * 0.5 + 0.3,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.015 + Math.random() * 0.02,
      });
    }

    // Data packets traveling along connection lines
    const packets: Array<{
      from: number;
      to: number;
      progress: number;
      speed: number;
    }> = [];

    for (let i = 0; i < 8; i++) {
      const from = Math.floor(Math.random() * particleCount);
      let to = Math.floor(Math.random() * particleCount);
      while (to === from) to = Math.floor(Math.random() * particleCount);
      packets.push({
        from,
        to,
        progress: Math.random(),
        speed: 0.005 + Math.random() * 0.008,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Get current CSS accent color dynamically
      const computedStyle = getComputedStyle(document.documentElement);
      const accentRgbStr = computedStyle.getPropertyValue('--accent-rgb').trim() || '168, 85, 247';

      // 1. Draw subtle background cyber grid lines
      ctx.strokeStyle = `rgba(${accentRgbStr}, 0.03)`;
      ctx.lineWidth = 1;
      const gridSize = 80;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Motion update & particle rendering
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Slight mouse attraction physics
        const mdx = mouseX - p1.x;
        const mdy = mouseY - p1.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 180) {
          const force = (180 - mDist) / 180;
          p1.x += (mdx / mDist) * force * 0.4;
          p1.y += (mdy / mDist) * force * 0.4;
        }

        // Standard drift update
        p1.x += p1.vx;
        p1.y += p1.vy;
        p1.pulse += p1.pulseSpeed;

        // Soft bounce boundaries
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw particle node
        const currentAlpha = p1.alpha + Math.sin(p1.pulse) * 0.15;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRgbStr}, ${Math.max(0.15, currentAlpha)})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${accentRgbStr}, 0.8)`;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const lineAlpha = (1 - dist / 150) * 0.2;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${accentRgbStr}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // 3. Render animated network data packets traveling along nodes
      packets.forEach((packet) => {
        packet.progress += packet.speed;
        if (packet.progress >= 1) {
          packet.progress = 0;
          packet.from = Math.floor(Math.random() * particleCount);
          packet.to = Math.floor(Math.random() * particleCount);
        }

        const pStart = particles[packet.from];
        const pEnd = particles[packet.to];

        if (pStart && pEnd) {
          const px = pStart.x + (pEnd.x - pStart.x) * packet.progress;
          const py = pStart.y + (pEnd.y - pStart.y) * packet.progress;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = `#ffffff`;
          ctx.shadowBlur = 12;
          ctx.shadowColor = `rgba(${accentRgbStr}, 1)`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.85,
      }}
    />
  );
};
