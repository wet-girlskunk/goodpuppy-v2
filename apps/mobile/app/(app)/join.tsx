
import { View, Text, Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

export default function NoGroup() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const router = useRouter();
  const [text, setText] = useState("");

  function onJoinPress() {
    router.navigate("/create");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.signupContainer}>
        <View>
          <Text style={styles.h2}>join group</Text>



        <View style={styles.section}>
          <Text style={styles.label}>enter code</Text>
          <TextInput style={styles.input} placeholder="enter code" value={text} onChangeText={setText} />
        </View>
          <Pressable style={({ pressed }) => [ styles.button, pressed && styles.buttonPressed, ]} onPress={onJoinPress} accessibilityRole="button" >
            <Text style={styles.buttonText}>
              ok!
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
