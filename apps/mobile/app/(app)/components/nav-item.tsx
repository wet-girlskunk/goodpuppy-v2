import { Link } from "expo-router";
import { Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../../../src/theme";
import { ReactNode } from "react";

export type NavItemProps = {
  name: string;
  href: string;
  icon?: ReactNode;
  active?: boolean;
}

export default function NavItem({ name, href, icon, active }: NavItemProps) {
  const { styles } = useTheme();

  return (
    <Link href={href} asChild>
      <Pressable style={StyleSheet.flatten([styles.navItem, active && styles.navActive,])} >
        <Text style={StyleSheet.flatten([styles.navh, active && styles.navhActive,])} >
          {icon} {name}
        </Text>
      </Pressable>
    </Link>
  );
}