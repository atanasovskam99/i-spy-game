import React, { useEffect, useRef, useState } from "react";
import "./LoseOverlay.css";
import {ActionButton} from "@/app/components/ActionButton/ActionButton";

interface LoseOverlayProps {
    onRetry: () => void;
    bottleBroken: boolean;
    setBottleBroken: React.Dispatch<React.SetStateAction<boolean>>;
}

export const LoseOverlay: React.FC<LoseOverlayProps> = ({
    onRetry,
    bottleBroken,
    setBottleBroken,
}) => {
    const bottleRef = useRef<HTMLDivElement | null>(null);
    const [bottleCentered, setBottleCentered] = useState(false);

    useEffect(() => {
        // Only run once on mount
        let timeout: NodeJS.Timeout;

        const frame = requestAnimationFrame(() => {
            setBottleCentered(true);
            timeout = setTimeout(() => setBottleBroken(true), 1000);
        });

        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(timeout);
        };
    }, [setBottleBroken]);

    return (
        <div className="lose-overlay">
            <div
                ref={bottleRef}
                className={`lose-overlay__bottle ${bottleCentered ? "lose-overlay__bottle--center" : ""} ${bottleBroken ? "lose-overlay__bottle--break" : ""}`}
            >
                <svg width="200" height="800" viewBox="0 0 200 400" fill="none">
                    <defs>
                        <clipPath id="topBroken">
                            <path d="M0,200 L20,190 L40,210 L60,190 L80,210 L100,190 L120,210 L140,190 L160,210 L180,190 L200,200 L200,0 L0,0 Z" />
                        </clipPath>
                        <clipPath id="bottomBroken">
                            <path d="M0,200 L20,210 L40,190 L60,210 L80,190 L100,210 L120,190 L140,210 L160,190 L180,210 L200,200 L200,400 L0,400 Z" />
                        </clipPath>

                        <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#8B2500"/>
                            <stop offset="30%" stopColor="#5C1A00"/>
                            <stop offset="100%" stopColor="#3D1100"/>
                        </linearGradient>
                    </defs>

                    {/* Top half */}
                    <g clipPath="url(#topBroken)" className="lose-overlay__top-half">
                        <rect x="75" y="0" width="50" height="5" rx="2" fill="#E8324A" />
                        <rect x="75" y="5" width="50" height="25" rx="3" fill="#C41E3A" />
                        <rect x="75" y="5" width="50" height="8" rx="3" fill="#E8324A" />
                        <rect x="85" y="30" width="30" height="35" fill="rgba(255,255,255,0.08)" />
                        <path
                            d="M70 100 Q50 120 45 160 Q40 200 50 240 Q55 260 55 280 Q50 320 55 360 Q60 380 70 390
                               L130 390 Q140 380 145 360 Q150 320 145 280 Q145 260 150 240 Q160 200 155 160
                               Q150 120 130 100 Z"
                            fill="rgba(255,255,255,0.35)"
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="2"
                        />
                    </g>

                    {/* Bottom half */}
                    <g clipPath="url(#bottomBroken)" className="lose-overlay__bottom-half">
                        <rect x="75" y="5" width="50" height="25" rx="3" fill="#C41E3A" />
                        <rect x="75" y="5" width="50" height="8" rx="3" fill="#E8324A" />
                        <rect x="85" y="30" width="30" height="35" fill="rgba(255,255,255,0.08)" />
                        <path
                            d="M70 100 Q50 120 45 160 Q40 200 50 240 Q55 260 55 280 Q50 320 55 360 Q60 380 70 390
                               L130 390 Q140 380 145 360 Q150 320 145 280 Q145 260 150 240 Q160 200 155 160
                               Q150 120 130 100 Z"
                            fill="rgba(255,255,255,0.35)"
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="2"
                        />
                    </g>
                </svg>
            </div>
            <h2 className="lose-overlay__title">{`Time's Up!`}</h2>
            <ActionButton onClick={onRetry}>Try Again</ActionButton>
            <audio src="/assets/audios/break.mp3" autoPlay />
        </div>
    );
};