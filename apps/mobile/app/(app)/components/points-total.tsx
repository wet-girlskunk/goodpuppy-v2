import { View, Text } from "react-native";

import { useTheme } from "../../../src/theme";

export default function PointsTotal({ title, points }: { title: string; points: number; }) {
  const { styles } = useTheme();

  return (
    <View style={styles.contain2}>
      <Text style={styles.tits}>{title}: {points}</Text>
    </View>
  );
}