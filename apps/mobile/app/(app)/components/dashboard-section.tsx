import { View, Text } from "react-native";
import { ReactNode } from "react";

import { useTheme } from "../../../src/theme";

export default function DashboardSection({ title, children }: { title: string, children: ReactNode | ReactNode[] }) {
  const { styles } = useTheme();

  return (
    <View style={{ width: "100%" }}>
      <Text style={styles.tits}>{title}</Text>
      {children}
    </View>
  );
};