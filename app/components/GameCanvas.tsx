'use client';

import { useEffect, useRef, useState } from "react";
import { Camera } from "../game/Camera";
import { GameEngine, Crate, Bubble } from "../game/GameEngine";

import { Timer } from "./Timer/Timer";
import { CokeBottleProgress } from "./CokeBottleProgress/CokeBottleProgress";
import { LoseOverlay } from "./LoseOverlay/LoseOverlay";
import { WinOverlay } from "./WinOverlay/WinOverlay";

import "./GameCanvas.css";

interface GameCanvasProps {
    variant: number;
}

export const GameCanvas = ({ variant }: GameCanvasProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const cratesRef = useRef<Crate[]>([]);
    const [foundCount, setFoundCount] = useState(0);
    const [glassCenter, setGlassCenter] = useState(false);
    const [timeLeft, setTimeLeft] = useState(15);
    const [gameOver, setGameOver] = useState(false);
    const [showReward, setShowReward] = useState(false);
    const [bottleBroken, setBottleBroken] = useState(false);

    const TOTAL_CRATES = 3;
    const winSoundRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        winSoundRef.current = new Audio("/assets/audios/win.mp3");
    }, [ ]);


    useEffect(() => {
        if (showReward && winSoundRef.current) {
            try {
                winSoundRef.current.currentTime = 0;
                winSoundRef.current.play();
            } catch (err) {
                console.warn("Audio playback blocked:", err);
            }
        }
    }, [showReward]);

    // Canvas & Game Engine
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const dpr = window.devicePixelRatio || 1;
        const ZOOM_FACTOR = 1.5;

        const backgrounds = { 1: "/assets/images/paris1.png", 2: "/assets/images/paris2.png" } as const;
        const crateSets = {
            1: ["/assets/images/crate1.png","/assets/images/crate2.png","/assets/images/crate3.png"],
            2: ["/assets/images/crate4.png","/assets/images/crate5.png","/assets/images/crate6.png"]
        } as const;

        const safeVariant = variant === 2 ? 2 : 1;
        const background = new Image();
        background.src = backgrounds[safeVariant];

        const crateImages = crateSets[safeVariant].map(src => {
            const img = new Image();
            img.src = src;
            return img;
        });

        const cratePositions: { [key: number]: { x: number; y: number }[] } = {
            1: [{x:3910,y:2670},{x:4140,y:2040},{x:230,y:2700}],
            2: [{x:1850,y:2100},{x:2550,y:700},{x:5100,y:2550}],
        };

        cratesRef.current = crateImages.map((img, idx) => ({
            ...cratePositions[safeVariant][idx],
            img,
            found: false,
            animScale: 1,
            animProgress: 0,
            animating: false,
            bubbles: [],
        }));

        let camera: Camera;
        let engine: GameEngine;
        let isDragging = false;
        let lastX = 0;
        let lastY = 0;

        const startDrag = (x: number, y: number) => { isDragging = true; lastX = x; lastY = y; };
        const moveDrag = (x: number, y: number) => {
            if (!isDragging || !camera || !engine) return;
            camera.move((lastX - x) * ZOOM_FACTOR, (lastY - y) * ZOOM_FACTOR);
            lastX = x;
            lastY = y;
        };
        const endDrag = () => { isDragging = false; };

        const onCrateClick = (idx: number) => {
            const crate = cratesRef.current[idx];
            if (!crate) return;
            crate.animating = true;
            crate.animProgress = 0;
            crate.bubbles = Array.from({ length: 5 }, () => ({
                x: Math.random() * crate.img.width,
                y: crate.img.height,
                vy: 1 + Math.random() * 1.5,
                alpha: 1,
                size: 4 + Math.random() * 4,
            } as Bubble));
        };

        const initGame = () => {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;

            camera = new Camera(
                (canvas.width / dpr) * ZOOM_FACTOR,
                (canvas.height / dpr) * ZOOM_FACTOR,
                background.width,
                background.height
            );

            engine = new GameEngine(canvas, camera, background, cratesRef.current, onCrateClick, ZOOM_FACTOR, dpr);
            engine.start();

            // Mouse & touch events
            const mouseDown = (e: MouseEvent) => startDrag(e.clientX, e.clientY);
            const mouseMove = (e: MouseEvent) => moveDrag(e.clientX, e.clientY);
            const mouseUp = () => endDrag();
            const mouseClick = (e: MouseEvent) => {
                const rect = canvas.getBoundingClientRect();
                engine.checkClick(e.clientX - rect.left, e.clientY - rect.top);
            };

            const mouseMoveHover = (e: MouseEvent) => {
                const rect = canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                engine.hoveredIdx = engine.getHoveredCrateIdx(x, y);
            };

            const touchStart = (e: TouchEvent) => { const t = e.touches[0]; if (!t) return; startDrag(t.clientX, t.clientY); };
            const touchMove = (e: TouchEvent) => { const t = e.touches[0]; if (!t) return; moveDrag(t.clientX, t.clientY); };
            const touchEnd = (e: TouchEvent) => {
                endDrag();
                const t = e.changedTouches[0]; if (!t) return;
                const rect = canvas.getBoundingClientRect();
                engine.checkClick(t.clientX - rect.left, t.clientY - rect.top);
            };

            canvas.addEventListener("mousedown", mouseDown);
            canvas.addEventListener("mousemove", mouseMove);
            canvas.addEventListener("mouseup", mouseUp);
            canvas.addEventListener("mouseleave", mouseUp);
            canvas.addEventListener("mousemove", mouseMoveHover);
            canvas.addEventListener("click", mouseClick);

            canvas.addEventListener("touchstart", touchStart, { passive: true });
            canvas.addEventListener("touchmove", touchMove, { passive: true });
            canvas.addEventListener("touchend", touchEnd);
            canvas.addEventListener("touchcancel", touchEnd);

            return () => {
                engine?.stop();
                canvas.removeEventListener("mousedown", mouseDown);
                canvas.removeEventListener("mousemove", mouseMove);
                canvas.removeEventListener("mouseup", mouseUp);
                canvas.removeEventListener("mouseleave", mouseUp);
                canvas.removeEventListener("mousemove", mouseMoveHover);
                canvas.removeEventListener("click", mouseClick);
                canvas.removeEventListener("touchstart", touchStart);
                canvas.removeEventListener("touchmove", touchMove);
                canvas.removeEventListener("touchend", touchEnd);
                canvas.removeEventListener("touchcancel", touchEnd);
            };
        };

        const tryInit = () => {
            if (background.complete && crateImages.every(img => img.complete)) initGame();
        };

        background.onload = tryInit;
        crateImages.forEach(img => img.onload = tryInit);

    }, [variant]);

    // Update found count
    useEffect(() => {
        const interval = setInterval(() => {
            const count = cratesRef.current.filter(c => c.found).length;
            setFoundCount(count);
            if (count === TOTAL_CRATES) setGlassCenter(true);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    // Timer
    useEffect(() => {
        if (gameOver || foundCount === TOTAL_CRATES) return; // stop timer on win
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setGameOver(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [gameOver, foundCount]);

    const allFound = foundCount === TOTAL_CRATES;


    return (
        <div className="game-canvas">
            <canvas ref={canvasRef} className="game-canvas__canvas"/>
            <Timer timeLeft={timeLeft}/>
            {!showReward && !gameOver &&
                <CokeBottleProgress foundCount={foundCount} totalCrates={TOTAL_CRATES} glassCenter={glassCenter}/>
            }
            {gameOver && !allFound &&
                <LoseOverlay bottleBroken={bottleBroken} setBottleBroken={setBottleBroken}
                             onRetry={() => window.location.reload()}/>
            }
            {allFound &&
                <WinOverlay allFound={allFound} showReward={showReward} onClaimReward={() => setShowReward(true)}
                            onRetry={() => window.location.reload()}/>
            }
            <button
                className="game-canvas__back-button"
                onClick={() => window.history.back()}
            >
                ← Back
            </button>
        </div>
    );
};