'use client';

import React from 'react';
import './LoadingOverlay.css';

export const LoadingOverlay = () => {
    const DOT_COUNT = 8;

    return (
        <div className="loading-overlay">
            <img
                className="loading-overlay__background"
                src="/assets/images/paris1.png"
                alt="background"
            />
            <div className="loading-overlay__overlay" />

            <div className="loading-overlay__bottle-wrapper">
                <img
                    className="loading-overlay__bottle-image"
                    src="/assets/images/reward.png"
                    alt="coke bottle"
                />

                <div className="loading-overlay__dots">
                    {Array.from({ length: DOT_COUNT }).map((_, i) => (
                        <span
                            key={i}
                            className="loading-overlay__dot"
                            style={{ '--i': i, '--total': DOT_COUNT } as React.CSSProperties}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};