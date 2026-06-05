'use client';

import { FRAME_TEMPLATES } from "@/data/frame";
import Image from "next/image";
import { detectTransparentSlots } from "@/lib/detect-slots";
import { useState } from "react";

export default function StepFrame({ session, onNext }) {
    const [scanningId, setScanningId] = useState(null);

    const filteredFrames = FRAME_TEMPLATES.filter(
        (frame) => frame.orientation === session.mode
    );

    const handleSelectFrame = async (frame) => {
        if (scanningId) return;

        if (!frame.slots) {
            try {
                setScanningId(frame.id);

                const autoDetectedSlots = await detectTransparentSlots(frame.src);

                onNext({
                    selectedFrameId: frame.id,
                    maxShots: autoDetectedSlots.length,
                    detectedSlots: autoDetectedSlots
                });
                return;
            } catch (error) {
                console.error("Gagal mendeteksi lubang frame otomatis:", error);
            } finally {
                setScanningId(null);
            }
        }
        // 2. Jika data slot bawaan sudah ada, langsung kirim payload dan pindah halaman
        onNext({
            selectedFrameId: frame.id,
            maxShots: frame.slots.length,
            detectedSlots: frame.slots
        });
    };

    return (
        <div className="w-full max-w-6xl flex flex-col items-center font-sans animate-[fade-in_0.3s_ease]">
            {filteredFrames.length === 0 ? (
                <div className="p-8 text-center text-placeholder bg-card border rounded-[20px] w-full">
                    No frames available for this layout yet.
                </div>
            ) : (
                <div className="grid gap-4 w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {filteredFrames.map((frame) => {
                        const isSelected = session.selectedFrameId === frame.id;
                        const isScanning = scanningId === frame.id;

                        return (
                            <button
                                key={frame.id}
                                type="button"
                                disabled={scanningId !== null}
                                onClick={() => handleSelectFrame(frame)}
                                className={`group relative bg-card border-1.5 rounded-[20px] p-1 flex flex-col items-center cursor-pointer transition-all duration-250 disabled:cursor-wait ${
                                    isSelected
                                        ? 'border-primary shadow-[0_0_0_3px_rgba(0,113,227,0.12)]'
                                        : 'border-border hover:border-primary/60'
                                } ${scanningId && !isScanning ? 'opacity-40' : ''}`}
                            >
                                <div className="relative w-full aspect-[9/16] bg-input rounded-xl overflow-hidden flex items-center justify-center p-2">
                                    <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000)] bg-[size:10px_10px] bg-[position:0_0,5px_5px]"/>

                                    <Image
                                        src={frame.src}
                                        width={1080}
                                        height={1920}
                                        alt={frame.name}
                                        className={`relative z-10 max-w-full max-h-full object-contain drop-shadow-md transition-transform ${isScanning ? 'animate-pulse' : ''}`}
                                    />

                                    {/* Loading Overlay saat Canvas mendeteksi lubang gambar */}
                                    {isScanning && (
                                        <div className="absolute inset-0 bg-black/40 z-20 flex flex-col items-center justify-center gap-2 backdrop-blur-sm">
                                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span className="text-[10px] font-medium text-white tracking-wider">SCANNING...</span>
                                        </div>
                                    )}
                                </div>

                                <div className="text-center w-full px-2 py-4 flex flex-col gap-2 items-center">
                                    <div className="text-xs font-semibold truncate text-foreground w-full">
                                        {frame.name}
                                    </div>
                                    <div className="text-[10px] line-clamp-2 text-foreground/40 w-full px-1">
                                        {frame.desc}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}