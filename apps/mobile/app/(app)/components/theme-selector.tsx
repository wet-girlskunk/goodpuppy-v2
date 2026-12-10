import { Pressable, View, Text } from "react-native";

import { themes } from "../../../styles/themes";
import { useTheme } from "../../../src/theme";

export default function ThemeSelector() {
  const { styles, theme, themeName, setTheme } = useTheme();

  return (
    <View style={styles.theme2}>
      {Object.keys(themes).map((item) => {
        const currentTheme =
          themes[item as keyof typeof themes];

        const isSelected = themeName === item;

        return (
          <Pressable
            key={item}
            style={({ pressed }) => [
              styles.theme3,
              {
                backgroundColor: currentTheme.p,
                borderColor: isSelected
                  ? theme.t
                  : currentTheme.p,
              },
              pressed && styles.buttonPressed,
            ]}
            onPress={() =>
              setTheme(item as keyof typeof themes)
            }
          >
            <Text
              style={[
                styles.buttonText,
                { color: currentTheme.t },
              ]}
            >
              {item}
            </Text>
          </Pressable>
        );
      })}
    </View>
  )
}