import { create } from 'zustand';

type Theme = 'dark' | 'light';

interface ThemeState {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
}

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('kalosphere_theme') as Theme | null;
  return saved || 'dark';
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: getInitialTheme(),

  toggle: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('kalosphere_theme', next);
    document.documentElement.setAttribute('data-theme', next);
    set({ theme: next });
  },

  setTheme: (t) => {
    localStorage.setItem('kalosphere_theme', t);
    document.documentElement.setAttribute('data-theme', t);
    set({ theme: t });
  },
}));
