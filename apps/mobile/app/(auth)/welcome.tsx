import {
  View,
  Image,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Link, useRouter } from "expo-router";
import { useTheme } from "../../src/theme";


export default function Welcome() {
  const { theme, styles } = useTheme();
  const router = useRouter();

  function onLoginPress() {
    router.navigate("/login");
  }
  function onSignupPress(){
    router.navigate("/signup")
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.container}>
          <View style={styles.contain}>
            <Image style={styles.logo} accessibilityLabel="goodpuppy logo" source={require("../../assets/images/favi.webp")} />

            <Text style={styles.title}>goodpuppy.app</Text>

            <Text style={styles.subh}>a place to take care of your pets! 18+</Text>

            <Pressable onPress={onLoginPress} accessibilityRole="button">
              <Text style={styles.link}>
                already have an account?
              </Text>
            </Pressable>
            <Pressable onPress={onSignupPress} accessibilityRole="button">
              <Text style={styles.link}>
                need an account?
              </Text>
            </Pressable>


            <View style={{ flex: 1, flexDirection: "row", columnGap: 20, maxHeight: 10 }}>
              <Link href="/terms" style={styles.link}>terms of service</Link>
              <Link href="/privacy" style={styles.link}>privacy policy</Link>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}