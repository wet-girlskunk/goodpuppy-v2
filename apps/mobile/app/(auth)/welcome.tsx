import {
  View,
  Image,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useRouter } from "expo-router";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";


export default function Welcome() {
const { themeName } = useTheme();
const theme = themes[themeName];
const styles = createLoginStyles(theme);
  const router = useRouter();


  function onInviteCodePress() {
/*still gotta make this work */
  }

  function onLoginPress() {
    router.navigate("/login");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.container}>
          <View style={styles.contain}>
          <Image style={styles.logo} accessibilityLabel="goodpuppy logo" source={require("../../assets/images/favi.webp")}/>

          <Text style={styles.title}>goodpuppy.app</Text>

          <Text style={styles.subh}>a place to take care of your pets! 18+</Text>

          <Pressable onPress={onLoginPress} accessibilityRole="button">
            <Text style={styles.link}>
              already have an account?
            </Text>
          </Pressable>

          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}