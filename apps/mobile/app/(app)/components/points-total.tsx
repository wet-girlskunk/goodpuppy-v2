import { View, Text } from "react-native";

import { useTheme } from "../../../src/theme";
import { themes } from "../../../styles/themes";
import createLoginStyles from "../../../styles/style";

export default function PointsTotal({ title, points }: { title: string; points: number; }) {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  return (
    <View style={styles.contain2}>
      <Text style={styles.tits}>{title}: {points}</Text>
    </View>
  );
}