'use client';

import { useEffect, useState, ReactNode } from 'react';
import MarqueeText from 'react-marquee-text';
import 'react-marquee-text/dist/styles.css';

export default function MarqueeWrapper({ children }: { children: ReactNode }) {
    const [duration, setDuration] = useState(10);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 768px)');
        const updateDuration = () => setDuration(mediaQuery.matches ? 4 : 10);

        updateDuration();
        mediaQuery.addEventListener('change', updateDuration);
        return () => mediaQuery.removeEventListener('change', updateDuration);
    }, []);

    return (
        <MarqueeText
            direction="right"
            duration={duration}
            pauseOnHover={true}
            playOnlyInView={true}
        >
            {children}
        </MarqueeText>
    );
}
