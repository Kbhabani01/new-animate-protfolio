import React, { useRef, useEffect } from 'react';

export const CanvasTapeRibbon: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let scrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let waveTime = 0;
    let docHeight = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Measure the page once per scroll/resize instead of forcing layout every frame
    const measure = () => {
      docHeight =
        Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
      measure();
    };

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
      measure();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleResize();

    const render = () => {
      // Smooth scroll interpolation
      scrollY += (targetScrollY - scrollY) * (reduceMotion ? 1 : 0.1);
      if (!reduceMotion) waveTime += 0.02;

      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      if (width === 0 || document.hidden) {
        // Canvas is hidden at this breakpoint, or the tab is in the background: skip drawing
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      ctx.clearRect(0, 0, width, height);

      // We draw an analog magnetic cassette tape ribbon along the right margin
      const ribbonWidth = 14;
      const baseX = width - 42; // right side margin track
      const unwoundLength = Math.min(height, (height * 0.25) + progress * (height * 0.75));

      // Draw subtle guide rail line
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(227, 223, 213, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.moveTo(baseX, 0);
      ctx.lineTo(baseX, height);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw the tape ribbon curve
      ctx.save();
      ctx.beginPath();
      
      const pointsCount = 40;
      const points: { x: number; y: number }[] = [];

      for (let i = 0; i <= pointsCount; i++) {
        const t = i / pointsCount;
        const y = t * unwoundLength;
        // Harmonic organic wave flutter
        const wave = Math.sin(t * 8 + waveTime + scrollY * 0.005) * (8 + progress * 12);
        const x = baseX + wave;
        points.push({ x, y });
      }

      if (points.length > 1) {
        // Tape shadow
        ctx.beginPath();
        ctx.moveTo(points[0].x + 3, points[0].y + 3);
        for (let i = 1; i < points.length; i++) {
          const xc = (points[i].x + points[i - 1].x) / 2 + 3;
          const yc = (points[i].y + points[i - 1].y) / 2 + 3;
          ctx.quadraticCurveTo(points[i - 1].x + 3, points[i - 1].y + 3, xc, yc);
        }
        ctx.strokeStyle = 'rgba(22, 22, 22, 0.06)';
        ctx.lineWidth = ribbonWidth + 2;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Main Magnetic Tape Ribbon
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          const xc = (points[i].x + points[i - 1].x) / 2;
          const yc = (points[i].y + points[i - 1].y) / 2;
          ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
        }

        // Magnetic tape brown gradient
        const gradient = ctx.createLinearGradient(baseX - 20, 0, baseX + 20, 0);
        gradient.addColorStop(0, '#26180E');
        gradient.addColorStop(0.3, '#3D2817');
        gradient.addColorStop(0.5, '#4E341F'); // subtle glossy highlight
        gradient.addColorStop(0.8, '#322013');
        gradient.addColorStop(1, '#20130A');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = ribbonWidth;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Outer tape sheen stroke
        ctx.beginPath();
        ctx.moveTo(points[0].x - ribbonWidth / 3, points[0].y);
        for (let i = 1; i < points.length; i++) {
          const xc = (points[i].x + points[i - 1].x) / 2 - ribbonWidth / 3;
          const yc = (points[i].y + points[i - 1].y) / 2;
          ctx.quadraticCurveTo(points[i - 1].x - ribbonWidth / 3, points[i - 1].y, xc, yc);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Floating tape unwinding spool at the head
        const headPoint = points[points.length - 1];
        ctx.beginPath();
        ctx.arc(headPoint.x, headPoint.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#E85D2A';
        ctx.fill();
        ctx.strokeStyle = '#F7F5F0';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed top-0 right-0 h-full w-24 sm:w-32 pointer-events-none z-10 hidden xl:block"
      style={{ opacity: 0.85 }}
    />
  );
};
