import { usePathname } from "expo-router";
import { View } from "react-native";
import { HomeIcon, HeartIcon, ArrowSwitchIcon, GearIcon } from "@primer/octicons-react";

import { useTheme } from "../../../src/theme";
import NavItem from "./nav-item";

export default function Navbar() {
  const { styles } = useTheme();
  const pathname = usePathname();

  const links = [
    { name: "home", href: "/home", icon: <HomeIcon verticalAlign="middle" size={styles.navh.fontSize} /> },
    { name: "shop", href: "/shop-page", icon: <HeartIcon verticalAlign="middle" size={styles.navh.fontSize} /> },
    { name: "ledger", href: "/ledger-page", icon: <ArrowSwitchIcon verticalAlign="middle" size={styles.navh.fontSize} /> },
    { name: "settings", href: "/settings", icon: <GearIcon verticalAlign="middle" size={styles.navh.fontSize} /> },
  ] as const;

  return (
    <View style={styles.nav}>
      {links.map((item) => {
        const isActive =
          pathname === item.href ||
          pathname.startsWith(`${item.href}/`);

        return <NavItem key={item.name} name={item.name} href={item.href} active={isActive} icon={item.icon} />;
      })}
    </View>
  )
}