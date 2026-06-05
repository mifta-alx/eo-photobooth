'use client';

import { useState, useEffect, useRef } from 'react';
import CameraPermissionAlert from "@/components/camera-permission";

export default function StepCapture({ session, updateSession, onNext }) {
    const isAutoMode = session.shutterMode === 'auto';
    const [timerVal, setTimerVal] = useState(isAutoMode ? session.autoTimer : 0);

    const [countdown, setCountdown] = useState(0);
    const [isCounting, setIsCounting] = useState(false);
    const [flash, setFlash] = useState(false);
    const [isFlashActive, setIsFlashActive] = useState(false);
    const [cameraError, setCameraError] = useState(null);
    const [isCameraReady, setIsCameraReady] = useState(false);

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const streamRef = useRef(null);

    const maxPhotos = session.maxShots;

    const firstEmptyIndex = session.photos.findIndex(p => p === null || p === undefined);
    const currentShots = firstEmptyIndex !== -1 ? firstEmptyIndex : session.photos.length;

    const validPhotosCount = session.photos.filter(p => p !== null && p !== undefined).length;

    async function startCamera() {
        try {
            setCameraError(null);
            setIsCameraReady(false);

            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }

            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
                audio: false
            });
            streamRef.current = stream;
            if (videoRef.current) videoRef.current.srcObject = stream;
        } catch (err) {
            setCameraError("Could not access camera. Please check your browser permission settings.");
        }
    }

    useEffect(() => {
        const initCamera = async () => {
            await startCamera();
        };

        initCamera();
        return () => {
            if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
        };
    }, []);

    const triggerSnap = () => {
        if (isFlashActive) {
            setFlash(true);
            setTimeout(() => setFlash(false), 700);
        }

        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            const photoDataUrl = canvas.toDataURL('image/webp', 0.92);

            const updatedPhotos = [...session.photos];
            updatedPhotos[currentShots] = photoDataUrl;

            updateSession({ photos: updatedPhotos });
        }
        setIsCounting(false);
    };

    useEffect(() => {
        if (cameraError || isCounting || validPhotosCount >= maxPhotos || !isCameraReady) return;

        if (isAutoMode) {
            const autoTriggerTimeout = setTimeout(() => {
                setIsCounting(true);
                setCountdown(timerVal);
            }, 1200);

            return () => clearTimeout(autoTriggerTimeout);
        }
    }, [currentShots,validPhotosCount, isAutoMode, cameraError, maxPhotos, timerVal, isCounting]);

    useEffect(() => {
        if (currentShots === maxPhotos && maxPhotos > 0) {
            const redirectTimeout = setTimeout(() => {
                const generatedId = Math.random().toString(36).substring(2, 9);
                updateSession({ savedId: generatedId });
                if (onNext) onNext();
            }, 500);
            return () => clearTimeout(redirectTimeout);
        }
    }, [currentShots, maxPhotos, onNext, updateSession]);

    useEffect(() => {
        if (!isCounting || countdown <= 0) return;

        const interval = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    triggerSnap();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isCounting, countdown]);

    const startManualCountdown = () => {
        if (isCounting || isAutoMode || currentShots >= maxPhotos || cameraError || !isCameraReady ) return;
        if (timerVal === 0) {
            triggerSnap();
            return;
        }
        setIsCounting(true);
        setCountdown(timerVal);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.code === 'Space' || e.key === ' ') {
                if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
                    return;
                }

                e.preventDefault();

                startManualCountdown();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isCounting, isAutoMode, currentShots, maxPhotos, cameraError, isCameraReady, timerVal]);

    const handleRetake = (index) => {
        const updatedPhotos = [...session.photos];
        updatedPhotos[index] = null;

        updateSession({ photos: updatedPhotos });
        setIsCounting(false);
    };

    return (
        <div className="w-full max-w-[720px] flex flex-col items-center animate-[fade-in_0.3s_ease] font-sans px-4 sm:px-0">
            {flash && <div className="fixed inset-0 bg-white opacity-95 z-[9999] pointer-events-none" />}
            <canvas ref={canvasRef} className="hidden" />
            <div className="flex flex-col items-center gap-5 w-full">

                <div className="relative bg-black rounded-[28px] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.15)] w-full aspect-[3/2]">
                    {cameraError ? (
                        <CameraPermissionAlert error={cameraError} onRetry={startCamera} />
                    ) : (
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            onCanPlay={() => setIsCameraReady(true)}
                            className="w-full h-full object-cover scale-x-[-1]"
                        />
                    )}
                    {isCameraReady && (

                    <div className="absolute inset-0 pointer-events-none flex flex-col justify-end p-6 z-10">
                        <div className="w-full flex items-center justify-between px-2">
                            <div className="w-24 flex justify-start">
                                <button
                                    type="button"
                                    onClick={() => setIsFlashActive(!isFlashActive)}
                                    className="pointer-events-auto flex items-center justify-center size-11 rounded-full border-none bg-black/40 hover:bg-black/60 backdrop-blur-md transition-all duration-200 cursor-pointer shadow-md active:scale-95"
                                    title={isFlashActive ? "Turn Flash Off" : "Turn Flash On"}
                                >
                                    {isFlashActive ? (
                                        <svg className="w-5 h-5 fill-[#ffe000] stroke-none drop-shadow-[0_0_5px_rgba(255,224,0,0.6)]" viewBox="0 0 24 24">
                                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 fill-none stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                                        </svg>
                                    )}
                                </button>
                            </div>

                            <div className="flex justify-center">
                                <button
                                    type="button"
                                    onClick={startManualCountdown}
                                    disabled={isCounting || isAutoMode || currentShots >= maxPhotos || cameraError}
                                    className={`pointer-events-auto w-[64px] h-[64px] relative rounded-full border-[3px] shadow-xl flex items-center justify-center transition-all duration-200 before:content-[''] before:absolute before:w-[44px] before:h-[44px] before:rounded-full before:border before:border-black/10 ${
                                        isAutoMode
                                            ? 'bg-emerald-500/20 border-emerald-400/40 cursor-not-allowed opacity-40'
                                            : 'bg-white border-white/80 cursor-pointer hover:scale-105 active:scale-95 disabled:opacity-20'
                                    }`}
                                />
                            </div>

                            {!isAutoMode && (
                            <div className="w-24 flex justify-end">
                                    <button
                                        type="button"
                                        disabled={isCounting}
                                        onClick={() => {
                                            setTimerVal((prev) => (prev === 0 ? 3 : prev === 3 ? 5 : 0));
                                        }}
                                        className="pointer-events-auto flex flex-col items-center justify-center size-11 rounded-full border-none bg-black/40 hover:bg-black/60 backdrop-blur-md text-white transition-all duration-200 cursor-pointer shadow-md active:scale-95 disabled:opacity-40"
                                        title="Ubah Timer"
                                    >
                                        {timerVal === 0 ? (
                                        <svg className="w-5 h-5 fill-none stroke-white" strokeWidth="2" viewBox="0 0 24 24">
                                            <circle cx="12" cy="12" r="10"/>
                                            <polyline points="12 6 12 12 16 14"/>
                                        </svg>
                                        ) : (
                                        <span className="text-sm font-bold leading-none">
                                            {timerVal}s
                                        </span>
                                        )}
                                    </button>
                            </div>
                            )}
                        </div>
                    </div>
                    )}

                    {isCounting && countdown > 0 && (
                        <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px] flex items-center justify-center z-20">
                            <div className="text-[112px] font-extralight text-white animate-[cpop_1s_cubic-bezier(0.34,1.56,0.64,1)] leading-none select-none tracking-tighter">{countdown}</div>
                        </div>
                    )}
                </div>

                {!cameraError && (
                <div className="flex gap-2.5 w-full justify-center px-1">
                    {Array.from({ length: maxPhotos }).map((_, i) => {
                        const hasPhoto = session.photos[i];
                        const isCurrent = i === currentShots;

                        return (
                            <div
                                key={i}
                                className={`flex-1 aspect-[3/2] rounded-xl bg-card border-[1.5px] relative overflow-hidden transition-all duration-200 ${
                                    isCurrent && !hasPhoto
                                        ? 'border-primary border-solid bg-primary/[0.03] shadow-[0_0_0_3px_rgba(0,113,227,0.08)]'
                                        : hasPhoto
                                            ? 'border-solid border-border'
                                            : 'border-dashed border-border/60 opacity-60'
                                }`}
                            >
                                {!hasPhoto ? (
                                    <div className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${isCurrent ? 'text-primary' : 'text-muted-foreground/50'}`}>{i + 1}</div>
                                ) : (
               //                      <div className="w-full h-full group relative">
               //                          <img src={hasPhoto} alt={`Shot ${i + 1}`} className="w-full h-full object-cover scale-x-[-1]" />
               //                          <button
               //                              type="button"
               //                              onClick={() => handleRetake(i)}
               //                              className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-1 cursor-pointer border-none text-white transition-all
               // @media-hover:hidden @media-hover:group-hover:flex"
               //                          >
               //                              <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/></svg>
               //                              <span className="text-[9px] font-bold tracking-wider">RETAKE</span>
               //                          </button>
               //                      </div>
                                    <div className="w-full h-full relative">
                                        {/* Foto tetap tampil penuh */}
                                        <img src={hasPhoto} alt={`Shot ${i + 1}`} className="w-full h-full object-cover scale-x-[-1]" />

                                        {/* Tombol Retake kecil mengambang di pojok kanan atas, langsung responsif tanpa hover */}
                                        <button
                                            type="button"
                                            onClick={() => handleRetake(i)}
                                            className="pointer-events-auto absolute top-1.5 right-1.5 size-6 rounded-full bg-black/70 hover:bg-black/90 active:scale-95 flex items-center justify-center border border-white/20 text-white transition-all cursor-pointer shadow-md"
                                            title="Retake foto ini"
                                        >
                                            {/* Menggunakan ikon silang (X) atau ikon memutar, x-mark di sini agar minimalis */}
                                            <svg className="w-3 h-3 stroke-current fill-none" strokeWidth="2.5" viewBox="0 0 24 24">
                                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                                <line x1="6" y1="6" x2="18" y2="18"></line>
                                            </svg>
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
                )}

            </div>
        </div>
    );
}