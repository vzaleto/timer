import {createContext, type ReactNode, useContext, useEffect, useState} from "react";
import { FluentProvider, webLightTheme, webDarkTheme } from "@fluentui/react-components";


type ThemeContextType = {
    isDark: boolean;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
    isDark: false,
    toggleTheme: () => {},
});

export const useThemeContext = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {

    const [isDark, setIsDark] = useState<boolean>(()=>{

        const storedTheme = localStorage.getItem('theme');
        return storedTheme === 'dark';
    });

    const toggleTheme = () =>{

        setIsDark((prev) => {
            const newTheme = !prev;
            localStorage.setItem('theme', newTheme ? 'dark' : 'light');
            return newTheme;
        });
        }

    // Меняем боди под тему
    useEffect(() => {
        document.body.style.backgroundColor = isDark ? '#121212' : '#ffffff';
        document.body.style.color = isDark ? '#f3f3f3' : '#323130';
    }, [isDark]);


    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            <FluentProvider theme={isDark ? webDarkTheme : webLightTheme}>
                {children}
            </FluentProvider>
        </ThemeContext.Provider>
    );
}
