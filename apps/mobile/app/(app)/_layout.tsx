
import { Slot, Link } from "expo-router";
import { View, Text, Pressable } from "react-native";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { ThemeProvider, useTheme } from "../../src/theme";

function AppLayoutContent() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  const links = [
    { name: "home", href: "/" },
    { name: "settings", href: "/settings" },
    { name: "shop", href: "/shop-page" },
    { name: "transactions", href: "/ledger-page" },
  ] as const;

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.nav}>
        {links.map((item) => (
          <Link key={item.name} href={item.href} asChild>
            <Pressable>
              <Text style={styles.navh}>
                {item.name}
              </Text>
            </Pressable>
          </Link>
        ))}
      </View>
      <Slot />
    </View>
  );
}

export default function AppLayout() {
  return (
    <ThemeProvider>
      <AppLayoutContent />
    </ThemeProvider>
  );
}
