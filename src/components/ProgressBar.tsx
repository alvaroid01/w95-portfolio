import { useEffect, useState } from 'react';
import { ProgressBar } from 'react95';

export default function ProgressBarUI() {
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setPercent(previousPercent => {
                if (previousPercent === 100) {
                    return 0;
                }
                const diff = Math.random() * 10;
                return Math.min(previousPercent + diff, 100);
            });
        }, 500);
        return () => {
            clearInterval(timer);
        };
    }, []);

    return <ProgressBar value={Math.floor(percent)} />;
}
