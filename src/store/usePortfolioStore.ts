import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark';

interface PortfolioState {
  theme: ThemeMode;
  isMobileMenuOpen: boolean;
  activeSection: string;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  setActiveSection: (sectionId: string) => void;
}

const getInitialTheme = (): ThemeMode => {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
};

export const usePortfolioStore = create<PortfolioState>((set) => ({
  theme: getInitialTheme(),
  isMobileMenuOpen: false,
  activeSection: 'inicio',

  toggleTheme: () =>
    set((state) => {
      const nextTheme: ThemeMode = state.theme === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', nextTheme === 'dark');
      try {
        localStorage.setItem('portfolio-theme', nextTheme);
      } catch {}
      return { theme: nextTheme };
    }),

  setTheme: (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {}
    set({ theme });
  },

  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  setActiveSection: (activeSection) => set({ activeSection }),
}));