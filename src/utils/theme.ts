// The theme is stored as a boolean under `darkMode`, dark by default.
// public/index.html applies it before the first paint; keep both in sync.
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'darkMode';

export const getInitialTheme = (): Theme => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'true') !== false ? 'dark' : 'light';
    } catch {
        return 'dark';
    }
};

export const applyTheme = (theme: Theme): void => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(theme === 'dark'));
    } catch {
        // Storage can be unavailable (private mode); the theme still applies for this visit.
    }
};
