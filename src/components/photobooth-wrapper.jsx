'use client';

import StepLogin from "@/components/step/login";
import StepOrientation from "@/components/step/orientation";
import StepFrame from "@/components/step/frame";
import StepCapture from "@/components/step/capture";
import StepResult from "@/components/step/result";
import Progress from "@/components/progress";
import {usePhotobooth} from "@/hooks/usePhotobooth";
import {STEP_HEADERS} from "@/lib/constant";

export default function PhotoboothWrapper() {
    const {
        session,
        isHydrated,
        updateSession,
        handleLoginSuccess,
        nextStep,
        prevStep,
        resetAll,
    } = usePhotobooth();

    if (!isHydrated) {
        return <div className="min-h-screen bg-background" />;
    }

    const currentHeader = STEP_HEADERS[session.step];

    return (
        <main className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center justify-center p-7 sm:px-5 sm:py-14 antialiased selection:bg-primary/20">
            <div className="w-full flex flex-col items-center transition-all">
                <Progress current={session.step} />

                <div className="w-full flex flex-col items-center animate-[fade-in_0.3s_ease]">
                    {session.step > 0 && currentHeader && (
                        <div className="text-center mb-8 animate-[fade-in_0.3s_ease]">
                            <h1 className="text-2xl font-semibold tracking-tight leading-none text-foreground font-sans">
                                {currentHeader.title}
                            </h1>
                            <p className="text-sm text-muted-foreground mt-2 font-sans">
                                {currentHeader.desc}
                            </p>
                        </div>
                    )}

                {session.step === 0 && (
                    <StepLogin onLoginSuccess={handleLoginSuccess} />
                )}

                {session.step === 1 && (
                    <StepOrientation session={session} updateSession={updateSession} onNext={nextStep} />
                )}

                {session.step === 2 && (
                    <StepFrame session={session} updateSession={updateSession} onNext={nextStep}/>
                )}

                {session.step === 3 && (
                    <StepCapture session={session} updateSession={updateSession} onNext={nextStep} />
                )}

                {session.step === 4 && (
                    <StepResult session={session} onReset={resetAll} />
                )}

                        <div className="flex items-center justify-center gap-2 mt-8 w-full">
                            {session.step > 1 && session.step < 4 && (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="active:scale-98 inline-flex items-center gap-1.5 bg-transparent text-primary border-none rounded-full px-4 py-3 text-sm font-medium cursor-pointer transition-all duration-200 font-sans hover:bg-primary/6"
                                >
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="13" y1="8" x2="3" y2="8"/>
                                        <polyline points="7 12 3 8 7 4"/>
                                    </svg>
                                    Back
                                </button>
                            )}
                        </div>

                </div>
            </div>
        </main>
    );
}