/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useRef, useState } from 'react';
import WindowUI from './Window';
import profileIcon from '../assets/computer.ico';
import docsIcon from '../assets/docs.ico';
import linkedinIcon from '../assets/linkedin.png';
import githubIcon from '../assets/github.png';
import SystemProperties from './windows/SystemProperties';
import LinkedInProfile from './windows/LinkeInProfile';

type Win = {
    id: number;
    title: string;
    content: React.ReactNode;
    position: { x: number; y: number };
};

const DesktopUI = () => {
    const [windows, setWindows] = useState<Win[]>([
        /*    {
            id: 1,
            title: 'System Properties',
            content: <SystemProperties />,
            position: { x: 120, y: 80 },
        }, */
    ]);

    const programs = [
        { id: 1, title: 'My System', icon: profileIcon, open: false, content: <SystemProperties /> },
        { id: 1, title: 'Skills', icon: docsIcon, open: false, content: <SystemProperties /> },
        { id: 1, title: 'Music', icon: docsIcon, open: false, content: <SystemProperties /> },
        { id: 3, title: 'LinkedIn', icon: linkedinIcon, open: false, content: <LinkedInProfile /> },
        { id: 3, title: 'Github', icon: githubIcon, open: false },
    ];

    const nextIdRef = useRef(3);

    const handleOpenWindow = useCallback((_id: number, title: string) => {
        const screenX = (window as any).viewport.segments[0].width / 2;
        const screenY = (window as any).viewport.segments[0].height / 2;
        console.log('Wuindoww', window, (window as any).viewport.segments[0].width / 2);
        setWindows(prev => [
            ...prev,
            {
                id: nextIdRef.current++,
                title,
                content: programs.find(e => e.title === title)?.content,
                position: { x: screenX, y: screenY }, // default new window position
            },
        ]);
    }, []);

    const handleCloseWindow = useCallback((id: number) => {
        setWindows(prev => prev.filter(w => w.id !== id));
    }, []);

    const handleSavePosition = useCallback((data: { id: number; x: number; y: number }) => {
        const { id, x, y } = data;

        // only update if changed to avoid extra renders
        setWindows(prev =>
            prev.map(w => {
                if (w.id !== id) return w;
                if (w.position.x === x && w.position.y === y) return w;
                return { ...w, position: { x, y } };
            })
        );
    }, []);

    return (
        <div className='Desktop'>
            {windows.map(w => (
                <WindowUI
                    key={w.id}
                    id={w.id}
                    title={w.title}
                    onClose={handleCloseWindow}
                    position={w.position}
                    onPositionChange={handleSavePosition}
                >
                    {w.content}
                </WindowUI>
            ))}
            {programs.map(p => (
                <IconUI key={p.id} id={p.id} img={p.icon} title={p.title} onClick={handleOpenWindow} />
            ))}
        </div>
    );
};

export default DesktopUI;
export const IconUI = (props: any) => {
    const { id, img, title, onClick } = props;
    return (
        <div className='Icon' onClick={() => onClick(id, title)}>
            <img src={img} alt='ico' width={48} height={48} />
            {title}
        </div>
    );
};
