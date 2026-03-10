import React from "react";
import "./ActionButton.css";

interface OverlayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    onClick: () => void;
}

export const ActionButton: React.FC<OverlayButtonProps> = ({ children, onClick }) => {
    return (
        <button className="action-button" onClick={onClick}>
            {children}
        </button>
    );
};