
import { View, Text } from "react-native";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";

export default function NoGroup() {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>create group</Text>
    </View>
  );
}
