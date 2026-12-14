import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Pencil, Eraser, Trash2 } from 'lucide-react';

interface Point {
  x: number;
  y: number;
  pressure?: number;
}

export const CanvasPencil: React.FC<{ active: boolean; onToggleActive?: () => void }> = ({
  active,
  onToggleActive
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEraser, setIsEraser] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const lastPointRef = useRef<Point | null>(null);

  // Resize canvas to match window
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  }, []);

  const getCanvasCoords = (e: React.MouseEvent | React.TouchEvent): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else if ('clientX' in e) {
      return {
        x: (e as React.MouseEvent).clientX - rect.left,
        y: (e as React.MouseEvent).clientY - rect.top,
      };
    }
    return null;
  };

  const drawPencilStroke = (from: Point, to: Point) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = '#2B2B2B';
      ctx.lineWidth = 1.8;

      // Realistic graphite texture with subtle jitter
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      // Graphite grain particles
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.floor(dist / 2));
      ctx.fillStyle = 'rgba(40, 40, 40, 0.4)';
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const px = from.x + (to.x - from.x) * t + (Math.random() - 0.5) * 1.5;
        const py = from.y + (to.y - from.y) * t + (Math.random() - 0.5) * 1.5;
        ctx.fillRect(px, py, 1.2, 1.2);
      }
    }
    ctx.restore();
    setHasDrawn(true);
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!active) return;
    const point = getCanvasCoords(e);
    if (!point) return;
    setIsDrawing(true);
    lastPointRef.current = point;
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !active) return;
    const point = getCanvasCoords(e);
    if (!point || !lastPointRef.current) return;
    drawPencilStroke(lastPointRef.current, point);
    lastPointRef.current = point;
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    lastPointRef.current = null;
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        className={`absolute inset-0 w-full h-full z-20 ${
          active ? (isEraser ? 'cursor-cell pointer-events-auto' : 'cursor-crosshair pointer-events-auto') : 'pointer-events-none'
        }`}
        style={{ touchAction: active ? 'none' : 'auto' }}
      />

      {/* Floating Pencil Controls Bar */}
      <div className="absolute top-24 right-4 sm:right-8 z-30 flex items-center gap-1.5 p-1.5 bg-[#F7F5F0]/90 backdrop-blur-md border border-[#E3DFD5] rounded-full shadow-paper text-xs">
        <button
          onClick={onToggleActive}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 font-medium ${
            active
              ? 'bg-ink text-paper shadow-sm'
              : 'hover:bg-[#EFECE4] text-ink-muted hover:text-ink'
          }`}
          title={active ? 'Exit sketch mode' : 'Pick up the pencil to draw anywhere'}
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>{active ? 'Sketching' : 'Pick up pencil'}</span>
          {active && <span className="w-1.5 h-1.5 rounded-full bg-cassette-orange animate-pulse" />}
        </button>

        {active && (
          <>
            <div className="w-[1px] h-4 bg-[#E3DFD5] mx-0.5" />
            <button
              onClick={() => setIsEraser(false)}
              className={`p-1.5 rounded-full transition-colors ${
                !isEraser ? 'bg-[#EFECE4] text-ink' : 'text-ink-muted hover:text-ink'
              }`}
              title="Graphite Pencil"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsEraser(true)}
              className={`p-1.5 rounded-full transition-colors ${
                isEraser ? 'bg-[#EFECE4] text-ink' : 'text-ink-muted hover:text-ink'
              }`}
              title="Eraser"
            >
              <Eraser className="w-3.5 h-3.5" />
            </button>
            {hasDrawn && (
              <button
                onClick={clearCanvas}
                className="p-1.5 rounded-full hover:bg-red-50 text-ink-muted hover:text-red-600 transition-colors"
                title="Clear Sketch"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </>
        )}
      </div>
    </>
  );
};
