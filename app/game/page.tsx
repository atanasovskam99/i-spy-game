'use client';

export const dynamic = 'force-dynamic';

import { Suspense } from 'react';
import { LoadingOverlay } from "@/app/components/LoadingOverlay/LoadingOverlay";
import GamePageWrapper from './GamePageWrapper';

const Page = () => {
    return (
        <Suspense fallback={<LoadingOverlay/>}>
            <GamePageWrapper />
        </Suspense>
    );
}

export default Page;