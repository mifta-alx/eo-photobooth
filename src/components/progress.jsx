'use client';

export default function Progress({ current }) {
    if (current === 0) return null;

    return (
        <div className="flex items-center gap-1.5 mb-8 font-sans">
            {[1, 2, 3, 4].map((i) => (
                <div
                    key={i}
                    className={`h-1.5 transition-all duration-300 ${
                        i === current
                            ? 'w-5.5 rounded-[3px] bg-primary'
                            : i < current
                                ? 'w-1.5 rounded-full bg-primary opacity-35'
                                : 'w-1.5 rounded-full bg-border'
                    }`}
                />
            ))}
        </div>
    );
}