import React, { useEffect, useRef } from 'react';

// Each ribbon has a set of points that follow the cursor with spring physics
class Ribbon {
    points: { x: number; y: number; vx: number; vy: number }[];
    color: string;
    tension: number;
    friction: number;

    constructor(color: string, length: number, tension: number, friction: number) {
        this.color = color;
        this.tension = tension;
        this.friction = friction;
        this.points = Array.from({ length }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    }

    update(mouseX: number, mouseY: number) {
        // Lead point follows mouse instantly
        this.points[0].x = mouseX;
        this.points[0].y = mouseY;

        // Subsequent points follow the previous one with spring physics
        for (let i = 1; i < this.points.length; i++) {
            const p = this.points[i];
            const prev = this.points[i - 1];

            const dx = prev.x - p.x;
            const dy = prev.y - p.y;

            const ax = dx * this.tension;
            const ay = dy * this.tension;

            p.vx += ax;
            p.vy += ay;
            p.vx *= this.friction;
            p.vy *= this.friction;

            p.x += p.vx;
            p.y += p.vy;
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        if (this.points.length < 3) return;

        // Draw multiple layers with decreasing width and increasing brightness for the glow
        const drawLayer = (widthMult: number, opacity: number, blur: number, isCore: boolean) => {
            ctx.beginPath();
            ctx.moveTo(this.points[0].x, this.points[0].y);

            for (let i = 1; i < this.points.length - 2; i++) {
                const xc = (this.points[i].x + this.points[i + 1].x) / 2;
                const yc = (this.points[i].y + this.points[i + 1].y) / 2;

                // Tapering width: thickest at head (i=0), thinning towards tail
                const taper = Math.max(0.1, 1 - (i / this.points.length));
                ctx.lineWidth = widthMult * taper;
                ctx.strokeStyle = isCore ? '#ffffff' : this.color;
                ctx.globalAlpha = opacity * taper;
                ctx.shadowBlur = blur * taper;
                ctx.shadowColor = isCore ? '#ffffff' : this.color;

                ctx.quadraticCurveTo(this.points[i].x, this.points[i].y, xc, yc);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(xc, yc);
            }

            // Finish the line
            const lastIdx = this.points.length - 1;
            ctx.quadraticCurveTo(
                this.points[lastIdx - 1].x,
                this.points[lastIdx - 1].y,
                this.points[lastIdx].x,
                this.points[lastIdx].y
            );
            ctx.stroke();
        };

        // Layer 1: Global Glow Aura
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        drawLayer(12, 0.15, 20, false);

        // Layer 2: Colored Neon Tube
        drawLayer(4, 0.4, 10, false);

        // Layer 3: Bright Core Light
        drawLayer(1.2, 0.8, 0, true);

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }
}

export const GalaxyCursor: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouse = useRef({ x: 0, y: 0 });
    const ribbons = useRef<Ribbon[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        handleResize();

        // Initialize 3-5 independent ribbons with different physics
        const galaxyColors = ['#ff69b4', '#7000ff', '#00f2ff', '#ff00ff', '#4ca9ff'];
        ribbons.current = galaxyColors.map((color, i) => {
            return new Ribbon(
                color,
                20 + i * 5, // different lengths
                0.025 + i * 0.005, // different tensions
                0.85 + i * 0.02 // different frictions
            );
        });

        // Initial position
        mouse.current.x = window.innerWidth / 2;
        mouse.current.y = window.innerHeight / 2;
        ribbons.current.forEach(r => {
            r.points.forEach(p => {
                p.x = mouse.current.x;
                p.y = mouse.current.y;
            });
        });

        const animate = () => {
            // Motion blur: Instead of full clear, draw a semi-transparent black overlay
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.globalCompositeOperation = 'screen';

            ribbons.current.forEach(ribbon => {
                ribbon.update(mouse.current.x, mouse.current.y);
                ribbon.draw(ctx);
            });

            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[9999] pointer-events-none"
            style={{ mixBlendMode: 'screen' }}
        />
    );
};
