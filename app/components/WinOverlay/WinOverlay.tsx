import React, {useEffect} from "react";
import "./WinOverlay.css";
import {ActionButton} from "@/app/components/ActionButton/ActionButton";

interface WinOverlayProps {
    onClaimReward: () => void;
    showReward: boolean;
    allFound: boolean;
    onRetry: () => void;
}

export const WinOverlay: React.FC<WinOverlayProps> = ({
    onClaimReward,
    showReward,
    allFound,
    onRetry,
}) => {

    return (
        <div className={`win-overlay ${allFound || showReward ? "win-overlay--visible" : ""}`}>
            {!showReward && (
                <div className="win-overlay__container">
                    <h2 className="win-overlay__title">
                        You found all the crates!
                    </h2>

                    <ActionButton onClick={onClaimReward}>
                        Claim your refresh moment
                    </ActionButton>
                </div>
            )}

            {showReward && (
                <div className="win-overlay__container win-overlay__container--reward">
                    <div className="win-overlay__bubble-neck">
                        {Array.from({length: 10}).map((_, i) => (
                            <span key={i} className="win-overlay__bubble"></span>
                        ))}
                    </div>
                    <img
                        className="win-overlay__reward-bottle"
                        key="prizeBottle"
                        src="/assets/images/reward.png"
                        alt="Your reward"
                    />

                    <ActionButton onClick={onRetry}>
                        Play Again
                    </ActionButton>
                </div>
            )}
        </div>
    );
};