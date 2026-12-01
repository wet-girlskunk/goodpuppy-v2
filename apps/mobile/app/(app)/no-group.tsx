
import {
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

export default function NoGroup() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const router = useRouter();

  function onInviteCodePress() {
    /* still gotta make this work */
  }

  function onJoinPress() {
    router.navigate("/join");
  }

  function onCreatePress() {
    router.navigate("/create");
  }

  function superCoolDevButton() {
    router.navigate("/home");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, }} >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined} >
        <View style={styles.signupContainer}>

          <View>
            <Text style={styles.h2}>
              no group
            </Text>
          </View>

          <View style={styles.section}>

            <Text style={styles.subh}>
              you're not in a group yet!
            </Text>

            <Text style={styles.subh}>
              would you like to...
            </Text>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={onJoinPress}
              accessibilityRole="button" >
              <Text style={styles.buttonText}>
                join one
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={onCreatePress}
              accessibilityRole="button">
              <Text style={styles.buttonText}>
                create one
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={superCoolDevButton}
              accessibilityRole="button" >
              <Text style={styles.buttonText}>
                riley's extra-cool dev button
              </Text>
            </Pressable>

          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
