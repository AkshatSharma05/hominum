import React, { useEffect, useRef } from "react";

const NeuralNet: React.FC<{ className?: string }> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      width = canvas.clientWidth || 300;
      height = canvas.clientHeight || 300;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    type Node = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      phase: number;
      sides: number;
      rotation: number;
      rotSpeed: number;
    };

    const makeNodes = (count: number) =>
      Array.from({ length: count }).map<Node>(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: 1.5 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
        sides: 3 + Math.floor(Math.random() * 4), // 3..6 sides
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
      }));

    const nodes = makeNodes(26);
    let raf = 0;

    const maxDist = () => Math.min(width, height) / 3;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // draw connecting lines
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          const m = maxDist();
          if (dist < m) {
            const alpha = 0.14 * (1 - dist / m);
            ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
            ctx.lineWidth = 1 * (1 - dist / m);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // draw nodes
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.phase += 0.04;
        const pulse = (Math.sin(n.phase) + 1) / 2;
        const radius = n.r + pulse * 1.6;

        // update rotation for a subtle spin
        n.rotation += n.rotSpeed;

        // low-poly nodes: draw regular polygon (triangle..hexagon)
        const drawPoly = (cx: CanvasRenderingContext2D, x: number, y: number, r: number, sides: number, rot: number) => {
          cx.beginPath();
          for (let i = 0; i < sides; i++) {
            const angle = rot + (i / sides) * Math.PI * 2;
            const px = x + Math.cos(angle) * r;
            const py = y + Math.sin(angle) * r;
            if (i === 0) cx.moveTo(px, py);
            else cx.lineTo(px, py);
          }
          cx.closePath();
        };

        // subtle radial gradient in white
        const grad = ctx.createRadialGradient(n.x, n.y, Math.max(1, radius * 0.2), n.x, n.y, radius * 1.8);
        grad.addColorStop(0, "rgba(255,255,255,0.95)");
        grad.addColorStop(0.4, "rgba(255,255,255,0.6)");
        grad.addColorStop(1, "rgba(255,255,255,0.06)");

        ctx.fillStyle = grad;
        drawPoly(ctx, n.x, n.y, radius, n.sides, n.rotation);
        ctx.fill();

        // faint white stroke to emphasize poly edges
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = "rgba(255,255,255,0.18)";
        drawPoly(ctx, n.x, n.y, radius, n.sides, n.rotation);
        ctx.stroke();
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className={className} aria-hidden>
      <canvas
        ref={canvasRef}
        className="w-full h-72 md:h-96 rounded-md"
        style={{ display: "block" }}
      />
    </div>
  );
};

export default NeuralNet;
