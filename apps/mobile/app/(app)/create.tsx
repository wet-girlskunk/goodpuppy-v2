
import { View, Text, Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

export default function NoGroup() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const [text, setText] = useState("");

  function onCreatePress() {
    /* still gotta make this work */
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.signupContainer}>
        <View>
          <Text style={styles.h2}>create group</Text>

          <TextInput style={styles.input} placeholder="enter group name" value={text} onChangeText={setText} />

          <Pressable style={({ pressed }) => [ styles.button, pressed && styles.buttonPressed, ]} onPress={onCreatePress} accessibilityRole="button" >
            
            <Text style={styles.buttonText}>
              ok!
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
