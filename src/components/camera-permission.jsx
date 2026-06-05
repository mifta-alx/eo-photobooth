'use client';

import {memo} from "react";

const CameraPermissionAlert= memo(({ error, onRetry }) => {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-zinc-950 text-white z-30 animate-[fade-in_0.2s_ease]">
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-full mb-4">
                <svg className="w-8 h-8 text-red-400 fill-none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z"/>
                </svg>
            </div>
            <h3 className="text-sm font-bold tracking-wide mb-1">Camera Access Denied</h3>
            <p className="text-xs text-zinc-400 max-w-[280px] leading-relaxed mb-5">
                {error || "Aplikasi membutuhkan izin kamera untuk mengambil foto photobooth."}
            </p>
            <button
                type="button"
                onClick={onRetry}
                className="pointer-events-auto px-5 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-zinc-200 transition-all cursor-pointer shadow-md active:scale-95 border-none"
            >
                Allow the camera
            </button>
        </div>
    );
})

CameraPermissionAlert.displayName = 'CameraPermissionAlert';
export default CameraPermissionAlert;