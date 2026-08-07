import { create } from "zustand";

type Themes = 'system' | 'light';

const getInitialTheme = () => {
    if (typeof window !== 'undefined') {
        return (localStorage.getItem('theme') as Themes) || 'system';
    };
    return 'system';
};

interface Properties {
    theme: Themes;
};

interface Methods {
    setTheme: (theme: Themes) => void;
};

const useThemeContext = create<Properties & Methods>((set) => ({
    theme: getInitialTheme(),
    setTheme: (theme) => {
        localStorage.setItem('theme', theme);
        set((old) => ({ ...old, theme }));
    }
}));

export { useThemeContext };