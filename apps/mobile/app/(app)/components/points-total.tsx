import { View, Text } from "react-native";

import { useTheme } from "../../../src/theme";

export default function PointsTotal({ title, points }: { title: string; points: number; }) {
  const { styles } = useTheme();

  return (
    <View style={styles.contain4}>
      <Text style={styles.tits}>{title}</Text>
      <Text style={styles.pointTotal}>{points} points</Text>
    </View>
  );
}