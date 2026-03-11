'use client';

import { useSearchParams } from 'next/navigation';
import { GameCanvas } from '../components/GameCanvas';

const GamePageWrapper = () => {
    const searchParams = useSearchParams();
    const variant = searchParams.get('variant') || '1';

    return <GameCanvas variant={Number(variant)} />;
}

export default GamePageWrapper;