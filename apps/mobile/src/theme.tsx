
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { themes, ThemeType } from "../styles/themes";
import createLoginStyles from "../styles/style";
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const THEME_KEY = "gp_theme";

type ThemeName = keyof typeof themes;

const DEFAULT_THEME_NAME: ThemeName = "pink";
const DEFAULT_THEME = themes[DEFAULT_THEME_NAME];

const ThemeContext = createContext<{
  themeName: ThemeName;
  styles: any; // don't look at this `any` type.. its embarrassing
  theme: ThemeType;
  setTheme: (name: ThemeName) => void;
}>({
  themeName: DEFAULT_THEME_NAME,
  styles: {},
  theme: DEFAULT_THEME,
  setTheme: () => { },
});

async function loadThemeFromStorage() {
  if (Platform.OS == "web") return localStorage.getItem(THEME_KEY);
  return SecureStore.getItemAsync(THEME_KEY);
}

async function saveThemeToStorage(themeName: ThemeName) {
  if (Platform.OS == "web") {
    localStorage.setItem(THEME_KEY, themeName);
  } else {
    await SecureStore.setItemAsync(THEME_KEY, themeName);
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>(DEFAULT_THEME_NAME);
  const [styles, setStyles] = useState<any>({});
  const [theme, _setTheme] = useState<ThemeType>(DEFAULT_THEME); // totally beautiful underscore to avoid function name collision.

  const loadTheme = useCallback(async () => {
    let storedThemeName: ThemeName = (await loadThemeFromStorage() || DEFAULT_THEME_NAME) as ThemeName;

    console.log(`we are attempting to load the theme: ${storedThemeName}`);

    setStyles(createLoginStyles(storedThemeName));

    setThemeName(storedThemeName || DEFAULT_THEME_NAME);
    _setTheme(themes[storedThemeName]);
  }, [themeName]);

  const setTheme = (themeName: ThemeName) => {
    setThemeName(themeName);
    _setTheme(themes[themeName]);
    saveThemeToStorage(themeName);
  }

  useEffect(() => {
    loadTheme();
  }, [themeName, loadTheme]);

  return (
    <ThemeContext.Provider value={{ themeName, setTheme, styles, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
