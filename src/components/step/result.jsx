'use client';

export default function StepResult({ session, onReset }) {
    const isLandscape = session.mode === 'landscape';

    return (
        <div className="w-full max-w-[340px] flex flex-col items-center gap-5.5 animate-[fade-in_0.3s_ease] font-sans">
            <div className="w-14 h-14 rounded-full bg-[#34c759]/10 border-2 border-[#34c759]/25 flex items-center justify-center">
                <svg className="w-6 h-6 stroke-[#34c759] fill-none" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            </div>

            <div className="text-center">
                <h1 className="text-xl font-semibold tracking-tight leading-none text-[#1d1d1f] font-sans">Photos saved!</h1>
                <p className="text-sm text-[#6e6e73] mt-2 font-sans">Scan the QR to view and download</p>
            </div>

            <div className="bg-white border border-[#e5e5ea] rounded-[20px] p-6.5 w-full flex flex-col items-center gap-3.5">
                <div className="w-[152px] h-[152px] bg-white border border-[#e5e5ea] rounded-[14px] p-3 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" width="128" height="128">
                        <rect x="8" y="8" width="32" height="32" rx="4" fill="none" stroke="#1d1d1f" strokeWidth="3.5"/>
                        <rect x="16" y="16" width="16" height="16" rx="2" fill="#1d1d1f"/>
                        <rect x="60" y="8" width="32" height="32" rx="4" fill="none" stroke="#1d1d1f" strokeWidth="3.5"/>
                        <rect x="68" y="16" width="16" height="16" rx="2" fill="#1d1d1f"/>
                        <rect x="8" y="60" width="32" height="32" rx="4" fill="none" stroke="#1d1d1f" strokeWidth="3.5"/>
                        <rect x="16" y="68" width="16" height="16" rx="2" fill="#1d1d1f"/>
                        <circle cx="50" cy="50" r="4" fill="#1d1d1f"/>
                        <rect x="58" y="46" width="8" height="8" rx="1" fill="#1d1d1f"/>
                        <rect x="70" y="46" width="8" height="8" rx="1" fill="#1d1d1f"/>
                        <rect x="58" y="58" width="8" height="8" rx="1" fill="#1d1d1f"/>
                        <rect x="70" y="70" width="8" height="8" rx="1" fill="#1d1d1f"/>
                    </svg>
                </div>

                <div className="text-xs text-[#0071e3] font-medium bg-[#0071e3]/6 rounded-full px-3.5 py-1.5 font-sans">
                    photobooth.app/p/{session.savedId}
                </div>

                <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className={`rounded border border-[#e5e5ea] bg-gradient-to-br from-[#e0e0e0] to-[#c8c8c8] flex items-center justify-center text-[10px] font-semibold text-black/30 w-13 font-sans ${isLandscape ? 'aspect-4/3' : 'aspect-3/4'}`}
                        >
                            {i}
                        </div>
                    ))}
                </div>

                <div className="flex gap-2.5 w-full mt-2">
                    <button className="flex-1 text-sm font-medium bg-[#0071e3] text-white border-none rounded-full py-3 font-sans cursor-pointer transition-all hover:bg-[#0077ed]">
                        Download
                    </button>
                    <button
                        onClick={onReset}
                        className="flex-1 text-sm font-medium border border-[#e5e5ea] rounded-full py-3 bg-transparent text-[#6e6e73] font-sans cursor-pointer transition-all hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
                    >
                        New session
                    </button>
                </div>
            </div>
        </div>
    );
}