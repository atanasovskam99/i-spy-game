import React from "react";
import "./Timer.css";

interface TimerProps {
    timeLeft: number;
}

export const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
    return (
        <div className="timer">
            ⏱ {timeLeft}:00s
        </div>
    );
};