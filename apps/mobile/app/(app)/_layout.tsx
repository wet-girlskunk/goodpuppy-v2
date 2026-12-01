
import { Slot, Link, usePathname } from "expo-router";
import { View, Text, Pressable } from "react-native";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";

export default function AppLayout() {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);
  const pathname = usePathname();

  const links = [
    { name: "home", href: "/" },
    { name: "settings", href: "/settings" },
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
