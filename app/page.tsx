'use client';

import {useEffect, useState} from "react";
import { useRouter } from "next/navigation";
import "./page.css";

const GAME_VARIANTS = [
    {
        id: 1,
        name: "Retro Paris",
        bg: "/assets/images/paris1.png",
        preview: "/assets/images/paris1.png",
    },
    {
        id: 2,
        name: "Modern Paris",
        bg: "/assets/images/paris2.png",
        preview: "/assets/images/paris2.png",
    },
];

const Page= () => {
    const router = useRouter();
    const [hoveredGame, setHoveredGame] = useState<number | null>(1);
    const [letterOffsets, setLetterOffsets] = useState<number[] | null>(null);
    const title = "Pixel Paris Treasure Hunt";

    useEffect(() => {
        const id = requestAnimationFrame(() => {
            setLetterOffsets(title.split("").map(() => (Math.random() - 0.5) * 6));
        });

        return () => cancelAnimationFrame(id);
    }, []);

    return (
        <div className="home">
            {GAME_VARIANTS.map((game) => (
                <div
                    key={game.id}
                    className={`home-bg ${hoveredGame === game.id ? "active" : ""}`}
                    style={{backgroundImage: `url(${game.bg})`}}
                />
            ))}
            <div className="home-overlay"/>
            <div className="home-content">
                <h1 className="coke-logo-title">
                    {title.split("").map((char, i) => (
                        <span
                            key={i}
                            style={{
                                display: "inline-block",
                                transform: letterOffsets ? `translateY(${letterOffsets[i]}px)` : "translateY(0px)",
                                transition: "transform 0.2s ease",
                            }}
                        >
                            {char}
                        </span>
                    ))}
                </h1>
                <p className="home-subtitle">
                    Explore the city. Find the hidden
                    <span className="highlight"> Coca-Cola</span> crates.
                    Unlock the reward.
                </p>
                <div className="game-cards">
                    {GAME_VARIANTS.map((game) => (
                        <div
                            key={game.id}
                            className="game-card"
                            onMouseEnter={() => setHoveredGame(game.id)}
                            onClick={() => router.push(`/game?variant=${game.id}`)}
                        >
                            <img src={game.preview} alt={game.name}/>
                            <div className="card-gradient"/>
                            <div className="card-title">{game.name}</div>
                            <div className="card-glow"/>
                        </div>
                    ))}
                </div>
                <p className="home-footer">Choose a map to begin the hunt</p>
            </div>
        </div>
    );
}

export default Page;