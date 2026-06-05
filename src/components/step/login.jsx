'use client';

import { useLogin } from '@/hooks/useLogin';

export default function StepLogin({ onLoginSuccess }) {
    const {
        username,
        setUsername,
        password,
        setPassword,
        error,
        isLoading,
        handleSubmit,
    } = useLogin(onLoginSuccess);

    return (
        <div className="w-full max-w-[400px] bg-card border border-border rounded-[24px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] animate-[fade-in_0.3s_ease] font-sans">
            <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 stroke-primary fill-none" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                </div>
                <h1 className="text-xl font-semibold tracking-tight text-foreground font-sans">Internal EO Login</h1>
                <p className="text-xs text-muted-foreground mt-1.5 font-sans">Aplikasi dikunci. Masuk untuk memulai sesi photobooth.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans">
                <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5 px-0.5 font-sans">Username Team</label>
                    <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="nama@eo-kamu.com"
                        className="w-full bg-input border border-border rounded-xl px-3.5 py-3 text-sm font-sans text-foreground placeholder-placeholder focus:outline-none focus:border-primary focus:bg-card transition-all"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5 px-0.5 font-sans">Password</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-input border border-border rounded-xl px-3.5 py-3 text-sm font-sans text-foreground placeholder-placeholder focus:outline-none focus:border-primary focus:bg-card transition-all"
                    />
                </div>

                {error && (
                    <div className="text-xs font-medium text-destructive-foreground bg-destructive rounded-lg p-2.5 text-center border border-destructive-border font-sans">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary text-white font-medium rounded-full py-3.5 text-sm mt-2 transition-all cursor-pointer font-sans tracking-tight hover:bg-primary-hover active:scale-98 disabled:opacity-50"
                >
                    {isLoading ? 'Memverifikasi...' : 'Buka Aplikasi'}
                </button>
            </form>
        </div>
    );
}