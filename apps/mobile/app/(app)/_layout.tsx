
import { Slot, Link, usePathname } from "expo-router";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTheme } from "../../src/theme";

function AppLayoutContent() {
  const { theme, styles } = useTheme();
  const pathname = usePathname();

  const links = [
    { name: "home", href: "/home" },
    { name: "settings", href: "/settings" },
    { name: "shop", href: "/shop-page" },
    { name: "transactions", href: "/ledger-page" },
  ] as const;

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.nav}>
        {links.map((item) => {
          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link key={item.name} href={item.href} asChild>
              <Pressable style={StyleSheet.flatten([ styles.navItem, isActive && styles.navActive, ])} >
                <Text style={StyleSheet.flatten([ styles.navh, isActive && styles.navhActive, ])} >
                  {item.name}
                </Text>
              </Pressable>
            </Link>
          );
        })}
      </View>

      <Slot />
    </View>
  );
}

export default function AppLayout() {
  return <AppLayoutContent />;
}
