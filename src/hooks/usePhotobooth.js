'use client';

import { useState, useEffect } from 'react';

const AUTH_KEY = 'isEOAuthenticated';
const SESSION_STORAGE_KEY = 'photobooth_session';

const DEFAULT_SHUTTER_MODE = process.env.NEXT_PUBLIC_DEFAULT_SHUTTER_MODE || 'auto';
const DEFAULT_AUTO_TIMER = Number(process.env.NEXT_PUBLIC_DEFAULT_AUTO_TIMER) || 5;

const DEFAULT_SESSION = {
    step: 1,
    mode: '',
    selectedFrameId: null,
    maxShots: 0,
    photos: [],
    filter: 'none',
    savedId: null,

    shutterMode: DEFAULT_SHUTTER_MODE,
    autoTimer: DEFAULT_AUTO_TIMER
};

export function usePhotobooth() {
    const [session, setSession] = useState(() => {
        const isClient = typeof window !== 'undefined';
        const isLoginSaved = isClient ? localStorage.getItem(AUTH_KEY) === 'true' : false;

        if (!isLoginSaved) {
            return { ...DEFAULT_SESSION, step: 0 };
        }
        console.log(process.env.NEXT_PUBLIC_DEFAULT_SHUTTER_MODE)
        if (isClient) {
            const savedSession = sessionStorage.getItem(SESSION_STORAGE_KEY);
            if (savedSession) {
                try {
                    const parsed = JSON.parse(savedSession);
                    if (parsed.step === 0) parsed.step = 1;
                    if (!parsed.shutterMode) parsed.shutterMode = DEFAULT_SHUTTER_MODE;
                    if (!parsed.autoTimer) parsed.autoTimer = DEFAULT_AUTO_TIMER;

                    return parsed;
                } catch (e) {
                    console.error("Error parsing session storage", e);
                }
            }
        }

        return DEFAULT_SESSION;
    });

    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        const handle = requestAnimationFrame(() => {
            setIsHydrated(true);
        });
        return () => cancelAnimationFrame(handle);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined' && session.step > 0) {
            sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
        }
    }, [session]);

    const updateSession = (fields) => {
        setSession((prev) => ({ ...prev, ...fields }));
    };

    const handleLoginSuccess = () => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(AUTH_KEY, 'true');
        }
        setSession({ ...DEFAULT_SESSION, step: 1 });
    };

    const handleLogout = () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem(AUTH_KEY);
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
        }
        setSession({ ...DEFAULT_SESSION, step: 0 });
    };

    const nextStep = (additionalFields = {}) => {
        setSession((prev) => ({
            ...prev,
            ...additionalFields,
            step: prev.step + 1
        }));
    };

    const prevStep = () => {
        setSession((prev) => {
            const nextStepValue = Math.max(1, prev.step - 1);

            if (nextStepValue === 1) {
                return {
                    ...prev,
                    step: nextStepValue,
                    mode: '',
                    selectedFrameId: null,
                    maxShots: 0
                };
            }
            if (nextStepValue === 2) {
                return {
                    ...prev,
                    step: nextStepValue,
                    selectedFrameId: null,
                    maxShots: 0,
                    detectedSlots: []
                };
            }
            return { ...prev, step: nextStepValue };
        });
    };

    const resetAll = () => {
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
        }
        setSession(DEFAULT_SESSION);
    };

    return {
        session,
        isHydrated,
        updateSession,
        handleLoginSuccess,
        handleLogout,
        nextStep,
        prevStep,
        resetAll,
    };
}