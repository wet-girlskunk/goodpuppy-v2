import { ReactNode } from "react";
import { View, Text } from "react-native";

import { useTheme } from "../../../../src/theme";

export default function SettingsSection({ title, children }: { title?: string, children: ReactNode | ReactNode[] }) {
  const { styles } = useTheme();
  return (
    <View style={styles.contain3}>
      {title && <Text style={styles.tits}>{title}</Text>}
      {children}
    </View>
  );
};