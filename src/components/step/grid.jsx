'use client';

export default function StepGrid({ session, updateSession }) {
    const isLandscape = session.mode === 'landscape';

    const gridOptions = isLandscape
        ? [
            { id: 1, label: 'Single Photo', slots: 1, textDesc: 'Full frame · 3:2' },
            { id: 4, label: '4-Photo Grid', slots: 4, textDesc: 'Symmetric · 2x2' },
        ]
        : [
            { id: 2, label: '2 Photos', slots: 2, textDesc: 'Vertical · 1x2' },
            { id: 3, label: '3 Photos', slots: 3, textDesc: 'Vertical · 1x3' },
            { id: 4, label: '4 Photos', slots: 4, textDesc: 'Classic strip · 1x4' }
        ];

    const handleSelectGrid = (gridId) => {
        updateSession({ grid: gridId });
    };

    const getPreviewLayoutClass = (slots) => {
        if (!isLandscape) return "grid grid-cols-1 aspect-[9/16]"

        switch (slots) {
            case 1:
                return 'grid grid-cols-1 grid-rows-1 aspect-[3/2]';
            case 4:
                return 'grid grid-cols-2 grid-rows-2 aspect-[3/2]';
            default:
                return 'grid grid-cols-1 aspect-[3/2]';
        }
    };
    return (
        <div className="w-full max-w-3xl flex flex-col items-center">

            <div className={`grid gap-3.5 w-full ${isLandscape ? "grid-cols-2" : "grid-cols-3"}`}>
                {gridOptions.map((option) => {
                    const isSelected = Number(session.grid) === option.id;
                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectGrid(option.id)}
                            className={`relative bg-card border-1.5 rounded-[20px] p-6 pb-5 flex flex-col items-center justify-center gap-3.5 cursor-pointer transition-all duration-250 font-sans ${
                                isSelected
                                    ? 'border-primary shadow-[0_0_0_3px_rgba(0,113,227,0.12)]'
                                    : 'border-border hover:border-primary hover:shadow-[0_0_0_3px_rgba(0,113,227,0.08),0_2px_16px_rgba(0,0,0,0.08)]'
                            }`}
                        >
                            <div
                                className={`w-full bg-border/40 rounded-lg p-2 gap-1 transition-colors ${
                                    isSelected ? 'bg-muted' : 'bg-input'
                                } ${getPreviewLayoutClass(option.slots)}`}
                            >
                                {Array.from({ length: option.slots }).map((_, index) => (
                                    <div
                                        key={index}
                                        className={`bg-card border rounded-sm transition-colors ${
                                            isSelected ? 'border-primary/40' : 'border-border/60'
                                        }`}
                                    />
                                ))}
                            </div>

                            <div className="text-center">
                                <div className="text-sm font-semibold tracking-tight text-foreground font-sans">
                                    {option.label}
                                </div>
                                <div className="text-xs text-placeholder mt-0.5 font-sans">
                                    {option.textDesc}
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}