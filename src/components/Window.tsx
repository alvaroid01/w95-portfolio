/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, Toolbar, WindowContent, Window, WindowHeader } from 'react95';

type Point = { x: number; y: number };

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

function useDebouncedCallback<T extends (...args: any[]) => void>(fn: T, delayMs: number) {
    const fnRef = useRef(fn);
    const timerRef = useRef<number | null>(null);
    const lastArgsRef = useRef<Parameters<T> | null>(null);

    useEffect(() => {
        fnRef.current = fn;
    }, [fn]);

    const debounced = useCallback(
        (...args: Parameters<T>) => {
            lastArgsRef.current = args;
            if (timerRef.current) window.clearTimeout(timerRef.current);
            timerRef.current = window.setTimeout(() => {
                timerRef.current = null;
                if (lastArgsRef.current) fnRef.current(...lastArgsRef.current);
            }, delayMs);
        },
        [delayMs]
    );

    const flush = useCallback(() => {
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        if (lastArgsRef.current) fnRef.current(...lastArgsRef.current);
    }, []);

    const cancel = useCallback(() => {
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        lastArgsRef.current = null;
    }, []);

    return { debounced, flush, cancel };
}

const WindowUI = ({ children, title, id, onClose, position, onPositionChange }: any) => {
    const windowRef = useRef<HTMLDivElement | null>(null);

    // local position for smooth dragging
    const [pos, setPos] = useState<Point>(position ?? { x: 320, y: 80 });

    // keep local in sync if parent changes (e.g. restore from storage)
    useEffect(() => {
        const setPosCall = async () => {
            if (!position) return;
            setPos(prev => (prev.x === position.x && prev.y === position.y ? prev : position));
        };
        setPosCall();
    }, [position?.x, position?.y]);

    useEffect(() => {
        const el = windowRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const x = Math.max(0, Math.round((window.innerWidth - rect.width) / 2));
        const y = Math.max(0, Math.round((window.innerHeight - rect.height) / 2));

        // only center if parent didn't already provide a custom position
        if (!position || (position.x === 120 && position.y === 80)) {
            setPos({ x, y });
            onPositionChange?.({ id, x, y });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const { debounced: savePosDebounced, flush: flushSavePos } = useDebouncedCallback(
        (data: { id: number; x: number; y: number }) => onPositionChange?.(data),
        80 // tweak: 50–120ms feels good
    );

    const dragRef = useRef<{
        isDragging: boolean;
        pointerId: number | null;
        grabOffset: Point;
    }>({
        isDragging: false,
        pointerId: null,
        grabOffset: { x: 0, y: 0 },
    });

    const style = useMemo<React.CSSProperties>(
        () => ({
            width: 'auto',
            height: 'auto',
            position: 'absolute',
            left: pos.x,
            top: pos.y,
        }),
        [pos.x, pos.y]
    );

    const onPointerDownHeader = useCallback((e: React.PointerEvent) => {
        // don’t start drag from interactive elements (extra safety)
        const target = e.target as HTMLElement;
        if (target.closest('button, a, input, textarea, select, [role="button"]')) return;

        if (e.pointerType === 'mouse' && e.button !== 0) return;

        const el = windowRef.current;
        if (!el) return;

        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

        const rect = el.getBoundingClientRect();
        dragRef.current.isDragging = true;
        dragRef.current.pointerId = e.pointerId;
        dragRef.current.grabOffset = { x: e.clientX - rect.left, y: e.clientY - rect.top };

        e.preventDefault();
    }, []);

    const onPointerMove = useCallback(
        (e: PointerEvent) => {
            const el = windowRef.current;
            const d = dragRef.current;
            if (!el || !d.isDragging) return;
            if (d.pointerId !== null && e.pointerId !== d.pointerId) return;

            const { grabOffset } = d;

            let nextX = e.clientX - grabOffset.x;
            let nextY = e.clientY - grabOffset.y;

            const rect = el.getBoundingClientRect();
            nextX = clamp(nextX, 0, window.innerWidth - rect.width);
            nextY = clamp(nextY, 0, window.innerHeight - rect.height);

            setPos({ x: nextX, y: nextY });
            savePosDebounced({ id, x: nextX, y: nextY }); // ✅ debounced store update
        },
        [id, savePosDebounced]
    );

    const stopDragging = useCallback(
        (e: PointerEvent) => {
            const d = dragRef.current;
            if (!d.isDragging) return;
            if (d.pointerId !== null && e.pointerId !== d.pointerId) return;

            d.isDragging = false;
            d.pointerId = null;

            // ✅ flush final position once on drag end
            flushSavePos();
        },
        [flushSavePos]
    );

    useEffect(() => {
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', stopDragging);
        window.addEventListener('pointercancel', stopDragging);

        return () => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', stopDragging);
            window.removeEventListener('pointercancel', stopDragging);
        };
    }, [onPointerMove, stopDragging]);

    return (
        <div ref={windowRef} style={style}>
            <Window resizable className='window'>
                <WindowHeader
                    className='window-title'
                    onPointerDown={onPointerDownHeader}
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        cursor: 'grab',
                        userSelect: 'none',
                        touchAction: 'none',
                    }}
                >
                    <div>
                        <span style={{ width: '100%' }}>{title}</span>
                    </div>

                    <div>
                        <Button
                            onPointerDown={(e: React.PointerEvent) => {
                                e.stopPropagation();
                                e.preventDefault();
                            }}
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                onClose(id);
                            }}
                        >
                            x
                        </Button>
                    </div>
                </WindowHeader>

                <Toolbar>
                    <Button variant='menu' size='sm'>
                        File
                    </Button>
                    <Button variant='menu' size='sm'>
                        Edit
                    </Button>
                    <Button variant='menu' size='sm' disabled>
                        Save
                    </Button>
                </Toolbar>

                <WindowContent>{children}</WindowContent>
            </Window>
        </div>
    );
};

export default WindowUI;
