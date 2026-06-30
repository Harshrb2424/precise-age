import React, { useEffect, useRef } from 'react';

interface SparklineProps {
  color: string;
}

export const Sparkline: React.FC<SparklineProps> = ({ color }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let offset = Math.random() * 100;

    // Set high-DPI scaling
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const points: number[] = Array.from({ length: 40 }, () => 0.5);

    const draw = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      
      // Update points based on a slow rolling wave
      offset += 0.05;
      points.shift();
      const waveValue = 0.5 + Math.sin(offset) * 0.2 + Math.cos(offset * 0.7) * 0.1;
      points.push(waveValue);

      // Draw path
      ctx.beginPath();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const sliceWidth = rect.width / (points.length - 1);
      
      // Draw smooth line
      for (let i = 0; i < points.length; i++) {
        const x = i * sliceWidth;
        const y = rect.height - points[i] * rect.height * 0.7 - rect.height * 0.15;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      // Apply neon glow to stroke
      ctx.shadowBlur = 8;
      ctx.shadowColor = color;
      ctx.stroke();
      
      // Reset glow for the filled gradient area
      ctx.shadowBlur = 0;

      // Draw gradient fill below the sparkline
      ctx.lineTo(rect.width, rect.height);
      ctx.lineTo(0, rect.height);
      ctx.closePath();
      
      const gradient = ctx.createLinearGradient(0, 0, 0, rect.height);
      gradient.addColorStop(0, `${color}25`); // 14% opacity
      gradient.addColorStop(1, `${color}00`); // 0% opacity
      ctx.fillStyle = gradient;
      ctx.fill();

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [color]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-10 mt-2 block" 
      style={{ width: '100%', height: '40px' }} 
    />
  );
};
