
import { createContext, useContext, useState } from "react";
import { themes } from "../styles/themes";

type ThemeName = keyof typeof themes;

const ThemeContext = createContext<{
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
}>({
  themeName: "blue",
  setThemeName: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>("blue");

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
