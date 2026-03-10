// app/game/GameEngine.ts
import { Camera } from "./Camera";

export interface Bubble {
    x: number;
    y: number;
    vy: number;
    alpha: number;
    size: number;
}

export interface Crate {
    x: number;
    y: number;
    img: HTMLImageElement;
    found: boolean;
    animScale: number;
    animProgress: number;
    animating: boolean;
    bubbles: Bubble[];
}

export class GameEngine {
    private ctx: CanvasRenderingContext2D;
    private animationFrameId?: number;
    private pourSound: HTMLAudioElement;
    public hoveredIdx: number | null = null;

    constructor(
        private canvas: HTMLCanvasElement,
        private camera: Camera,
        private background: HTMLImageElement,
        private crates: Crate[],
        private onCrateClick: (idx: number) => void,
        private zoomFactor: number = 1.5,
        private dpr: number = 1,
    ) {
        const ctx = canvas.getContext("2d")!;
        this.ctx = ctx;
        this.ctx.imageSmoothingEnabled = false;
        ctx.scale(dpr, dpr);

        this.pourSound = new Audio("/assets/audios/pour.mp3");
        this.pourSound.volume = 0.5;
    }

    start() {
        this.loop();
    }

    stop() {
        if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    }

    private loop = () => {
        this.render();
        this.animationFrameId = requestAnimationFrame(this.loop);
    };

    private render() {
        const { ctx, canvas, camera } = this;
        ctx.clearRect(0, 0, canvas.width / this.dpr, canvas.height / this.dpr);

        // Draw background
        ctx.drawImage(
            this.background,
            Math.round(camera.x),
            Math.round(camera.y),
            canvas.width / this.dpr * this.zoomFactor,
            canvas.height / this.dpr * this.zoomFactor,
            0,
            0,
            canvas.width / this.dpr,
            canvas.height / this.dpr
        );

        this.crates.forEach((crate, idx) => {
            const crateScreenX = Math.round((crate.x - camera.x) / this.zoomFactor);
            const crateScreenY = Math.round((crate.y - camera.y) / this.zoomFactor);

            // Animate crate pop ONLY if animating (after click)
            if (crate.animating) {
                crate.animProgress += 0.05;
                crate.animScale = 1 + Math.sin(crate.animProgress * Math.PI) * 0.5;
                if (crate.animProgress >= 1) {
                    crate.animating = false;
                    crate.animScale = 1;
                    crate.animProgress = 0;
                }
            } else {
                crate.animScale = 1;
            }

            const scaledSize = crate.img.width * crate.animScale;

            // Hover effect (only for unclicked crates)
            if (this.hoveredIdx === idx && !crate.found) {
                ctx.save();
                ctx.shadowColor = "yellow";
                ctx.shadowBlur = 15;
            }

            ctx.drawImage(
                crate.img,
                crateScreenX - (scaledSize - crate.img.width) / 2,
                crateScreenY - (scaledSize - crate.img.height) / 2,
                scaledSize,
                scaledSize
            );

            if (this.hoveredIdx === idx && !crate.found) ctx.restore();

            // Animate bubbles ONLY for clicked crates
            if (crate.bubbles.length > 0) {
                crate.bubbles.forEach((b) => {
                    ctx.beginPath();
                    ctx.arc(crateScreenX + b.x, crateScreenY + b.y, b.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255,255,255,${b.alpha})`;
                    ctx.fill();

                    b.y -= b.vy;
                    b.alpha -= 0.005;
                });

                crate.bubbles = crate.bubbles.filter((b) => b.alpha > 0);
            }
        });
    }

    getHoveredCrateIdx(screenX: number, screenY: number): number | null {
        const worldX = screenX * this.zoomFactor + this.camera.x;
        const worldY = screenY * this.zoomFactor + this.camera.y;

        for (let i = 0; i < this.crates.length; i++) {
            const crate = this.crates[i];
            if (
                worldX >= crate.x &&
                worldX <= crate.x + crate.img.width &&
                worldY >= crate.y &&
                worldY <= crate.y + crate.img.height
            ) {
                return i;
            }
        }
        return null;
    }

    checkClick(screenX: number, screenY: number) {
        this.crates.forEach((crate, idx) => {
            if (crate.found) return;

            const crateScreenX = Math.round((crate.x - this.camera.x) / this.zoomFactor);
            const crateScreenY = Math.round((crate.y - this.camera.y) / this.zoomFactor);
            const crateSize = crate.img.width;

            if (
                screenX >= crateScreenX &&
                screenX <= crateScreenX + crateSize &&
                screenY >= crateScreenY &&
                screenY <= crateScreenY + crateSize
            ) {
                crate.found = true;
                crate.animating = true;
                crate.animProgress = 0;

                // Generate bubbles only once on click
                crate.bubbles = Array.from({ length: 10 }, () => ({
                    x: Math.random() * crateSize,
                    y: Math.random() * crateSize,
                    vy: 0.1 + Math.random() * 0.2, // slower
                    alpha: 1,
                    size: 2 + Math.random() * 3,
                }));

                this.pourSound.currentTime = 0;
                this.pourSound.play();

                setTimeout(() => {
                    this.pourSound.pause();
                    this.pourSound.currentTime = 0;
                }, 2000);
                this.onCrateClick(idx);
            }
        });
    }
}