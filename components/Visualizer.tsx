import React, { useEffect, useRef } from 'react';

interface VisualizerProps {
  isActive: boolean;
  volume: number; // 0 to 1
}

const Visualizer: React.FC<VisualizerProps> = ({ isActive, volume }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      if (!isActive) {
        // Idle Animation: Gentle breathing pulse
        const breathingScale = 1 + Math.sin(time * 0.05) * 0.05;
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, 40 * breathingScale, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.4)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY, 30 * breathingScale, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(96, 165, 250, 0.1)';
        ctx.fill();

        time += 1;
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      // Active Animation
      // Dynamic radius based on volume
      // Use noise/sine waves to deform the circle
      const baseRadius = 60;
      const intensity = Math.min(volume * 1.5, 1); // Scale volume
      
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const angle = (i / 100) * Math.PI * 2;
        // Create 3 layers of noise for organic shape
        const rOffset = 
          Math.sin(angle * 5 + time * 0.1) * 5 + 
          Math.sin(angle * 13 + time * 0.2) * 3 +
          Math.sin(angle * 3 + time * 0.3) * (intensity * 40);
          
        const r = baseRadius + rOffset + (intensity * 30);
        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      // Gradient Fill
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 120);
      gradient.addColorStop(0, `rgba(147, 197, 253, ${0.8 + intensity * 0.2})`); // Core
      gradient.addColorStop(0.6, `rgba(59, 130, 246, ${0.4 + intensity * 0.4})`); // Mid
      gradient.addColorStop(1, 'rgba(59, 130, 246, 0)'); // Edge

      ctx.fillStyle = gradient;
      ctx.fill();

      // Outer Glow ring
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius + 40 + (intensity * 20), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(147, 197, 253, ${0.2 * intensity})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      time += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isActive, volume]);

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      <canvas 
        ref={canvasRef} 
        width={400} 
        height={400} 
        className="w-full h-full"
      />
      {!isActive && (
        <div className="absolute text-slate-500 font-medium tracking-widest text-sm uppercase top-[70%]">
          Agent Offline
        </div>
      )}
    </div>
  );
};

export default Visualizer;