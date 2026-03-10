import React from "react";
import "./CokeBottleProgress.css";

interface CokeBottleProgressProps {
    foundCount: number;
    totalCrates: number;
    glassCenter: boolean;
}

export const CokeBottleProgress: React.FC<CokeBottleProgressProps> = ({
    foundCount,
    totalCrates,
    glassCenter,
}) => {
    return (
        <div
            className={`coke-bottle-progress ${
                glassCenter ? "coke-bottle-progress--center" : ""
            }`}
        >
            <svg width="200" height="400" viewBox="0 0 200 400" fill="none">
                <defs>
                    <clipPath id="bottleClip">
                        <rect x="75" y="5" width="50" height="25" rx="3" />
                        <path d="M85 30 L85 60 Q70 80 70 100" />
                        <path d="M115 30 L115 60 Q130 80 130 100" />
                        <rect x="85" y="30" width="30" height="30" />
                        <path
                            d="M70 100 Q50 120 45 160 Q40 200 50 240 Q55 260 55 280 Q50 320 55 360
                            Q60 380 70 390 L130 390 Q140 380 145 360 Q150 320 145 280 Q145 260 150 240
                            Q160 200 155 160 Q150 120 130 100 Z"
                        />
                    </clipPath>

                    <linearGradient
                        id="liquidGradient"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor="#8B2500" />
                        <stop offset="30%" stopColor="#5C1A00" />
                        <stop offset="100%" stopColor="#3D1100" />
                    </linearGradient>
                </defs>

                {/* Bottle glass */}
                <g className="coke-bottle-progress__glass">
                    <rect x="75" y="5" width="50" height="25" rx="3" fill="#C41E3A" />
                    <rect x="75" y="5" width="50" height="8" rx="3" fill="#E8324A" />
                    <rect x="85" y="30" width="30" height="35" fill="rgba(255,255,255,0.08)" />
                    <path
                        d="M70 100 Q50 120 45 160 Q40 200 50 240 Q55 260 55 280 Q50 320 55 360
                        Q60 380 70 390 L130 390 Q140 380 145 360 Q150 320 145 280 Q145 260 150 240
                        Q160 200 155 160 Q150 120 130 100 Z"
                        fill="rgba(255,255,255,0.35)"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="2"
                    />
                </g>

                {/* Liquid */}
                <g clipPath="url(#bottleClip)" className="coke-bottle-progress__liquid">
                    <rect
                        x="40"
                        width="120"
                        y={390 - (foundCount / totalCrates) * 297}
                        height={(foundCount / totalCrates) * 297}
                        fill="url(#liquidGradient)"
                        style={{
                            transition: "all 0.8s cubic-bezier(.4,0,.2,1)",
                        }}
                    />
                    <rect
                        x="40"
                        width="120"
                        y={388 - (foundCount / totalCrates) * 297}
                        height="4"
                        fill="rgba(255,255,255,0.2)"
                    />
                </g>

                {/* Glass shine */}
                <path
                    d="M70 100 Q50 120 45 160 Q40 200 50 240 Q55 260 55 280 Q50 320 55 360
                    Q60 380 70 390 L80 390 Q70 380 68 360 Q65 320 68 280 Q68 260 62 240 Q52 200
                    57 160 Q62 120 80 100 Z"
                    fill="rgba(255,255,255,0.1)"
                />

                {/* Bottle highlights */}
                <ellipse cx="65" cy="200" rx="8" ry="40" fill="rgba(255,255,255,0.05)" />
                <ellipse cx="135" cy="200" rx="5" ry="30" fill="rgba(255,255,255,0.03)" />

                {/* Counter */}
                {!glassCenter && (
                    <text
                        className="coke-bottle-progress__counter"
                        x="100"
                        y="210"
                        textAnchor="middle"
                        fill="white"
                        fontSize="28"
                        fontWeight="bold"
                    >
                        {foundCount}/{totalCrates}
                    </text>
                )}
            </svg>
        </div>
    );
};