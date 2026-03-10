'use client';

import {GameCanvas} from '../components/GameCanvas'
import {useSearchParams} from "next/navigation";

export default function GamePage() {
    const searchParams = useSearchParams();
    const variant = searchParams.get('variant') || '1'; // default to 1 if none provided

    return (
        <div>
            <GameCanvas variant={Number(variant)} />
        </div>
    );
}