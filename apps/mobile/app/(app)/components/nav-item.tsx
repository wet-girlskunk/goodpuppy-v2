import { Link } from "expo-router";
import { Pressable, Text, StyleSheet, Dimensions } from "react-native";
import { useTheme } from "../../../src/theme";
import { ReactNode } from "react";

export type NavItemProps = {
  name: string;
  href: string;
  icon?: ReactNode;
  active?: boolean;
}

const MOBILE_WIDTH_BREAKPOINT = 576;

export default function NavItem({ name, href, icon, active }: NavItemProps) {
  const { styles } = useTheme();

  const { height, width } = Dimensions.get('window');
  const isMobileView = width < MOBILE_WIDTH_BREAKPOINT;

  return (
    <Link href={href} asChild>
      <Pressable style={StyleSheet.flatten([isMobileView ? styles.navItemMobile : styles.navItem, active && styles.navActive,])} >
        <Text style={StyleSheet.flatten([styles.navh, active && styles.navhActive,])} >
          {icon} {name}
        </Text>
      </Pressable>
    </Link>
  );
}