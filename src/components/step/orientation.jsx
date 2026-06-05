'use client';

const BadgeSelected = () => {
    return (
        <div className="absolute top-3 right-3 w-5 h-5 bg-primary rounded-full flex items-center justify-center shadow-sm animate-[cpop_0.2s_ease-out]">
            <svg className="w-3 h-3 stroke-white fill-none" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12" />
            </svg>
        </div>
    )
}

const Icon = ({mode, isSelected}) => {
    const strokeClass = isSelected ? 'stroke-primary' : 'stroke-placeholder';

    return mode === 'portrait' ? (
        <svg className={`w-5 h-5 fill-none stroke-1.5 ${strokeClass}`} viewBox="0 0 24 24">
            <rect x="5" y="2" width="14" height="20" rx="2.5" />
            <circle cx="12" cy="9" r="2.5" />
            <polyline points="7 18 10 15 13 18 17 12" />
        </svg>
    ) : (
        <svg className={`w-5 h-5 fill-none stroke-1.5 ${strokeClass}`} viewBox="0 0 24 24">
            <rect x="2" y="5" width="20" height="14" rx="2.5" />
            <circle cx="8.5" cy="11" r="2" />
            <polyline points="13 14 16 11 22 17" />
        </svg>
    );
}

const oriendatationData = [
    {
        mode : "landscape",
        title: "Landscape",
        scale: "Horizontal · 3:2",
        widthClass : "w-[76px] h-[54px]"
    },
    {
        mode : "portrait",
        title: "Potrait",
        scale: "Vertical · 9:16",
        widthClass : "w-[54px] h-[76px]"
    },
]

export default function StepOrientation({ session, updateSession, onNext }) {
    const handleSelectOrientation = (mode) => {
        updateSession({ mode: mode });

        if (onNext) {
            onNext();
        }
    };
    return (
        <div className="w-full max-w-xl flex flex-col items-center animate-[fade-in_0.3s_ease]">
            <div className="grid grid-cols-2 gap-3.5 w-full">
                {
                    oriendatationData.map((orientation, index) => {
                        const isSelected = orientation.mode === session.mode;
                        return(
                            <button
                                key={index}
                                onClick={() => handleSelectOrientation(orientation.mode)}
                                className={`relative bg-card border-1.5 rounded-[20px] p-7 pb-5.5 flex flex-col items-center justify-center gap-3.5 cursor-pointer transition-all duration-250 font-sans ${
                                    isSelected
                                        ? 'border-primary shadow-[0_0_0_3px_rgba(0,113,227,0.12)]'
                                        : 'border-border hover:border-primary hover:shadow-[0_0_0_3px_rgba(0,113,227,0.08),0_2px_16px_rgba(0,0,0,0.08)]'
                                }`}
                            >
                                <div className={`${orientation.widthClass} border-1.5 rounded-lg flex items-center justify-center transition-colors ${isSelected ? 'border-primary bg-muted' : 'border-border bg-input'}`}>
                                    <Icon mode={orientation.mode} isSelected={isSelected} />
                                </div>
                                <div className="text-center">
                                    <div className="text-sm font-semibold tracking-tight text-foreground font-sans">{orientation.title}</div>
                                    <div className="text-xs text-placeholder mt-0.5 font-sans">{orientation.scale}</div>
                                </div>
                            </button>
                        )
                    })
                }
            </div>
        </div>
    );
}