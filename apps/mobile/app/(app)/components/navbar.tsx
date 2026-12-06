import { Link, usePathname } from "expo-router";
import { View, Pressable, Text, StyleSheet } from "react-native";

import { useTheme } from "../../../src/theme";

export default function Navbar() {
  const links = [
    { name: "home", href: "/home" },
    { name: "shop", href: "/shop-page" },
    { name: "transactions", href: "/ledger-page" },
    { name: "settings", href: "/settings" },
  ] as const;

  const { styles } = useTheme();
  const pathname = usePathname();

  return (
    <View style={styles.nav}>
      {links.map((item) => {
        const isActive =
          pathname === item.href ||
          pathname.startsWith(`${item.href}/`);

        return (
          <Link key={item.name} href={item.href} asChild>
            <Pressable style={StyleSheet.flatten([styles.navItem, isActive && styles.navActive,])} >
              <Text style={StyleSheet.flatten([styles.navh, isActive && styles.navhActive,])} >
                {item.name}
              </Text>
            </Pressable>
          </Link>
        );
      })}
    </View>
  )
}