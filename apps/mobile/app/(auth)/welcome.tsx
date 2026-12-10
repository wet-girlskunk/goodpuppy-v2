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
          <View>
            <View style={styles.contain}>
             <Image style={styles.logo} accessibilityLabel="goodpuppy logo" source={require("../../assets/images/favi.webp")} />
            <Text style={styles.title}>goodpuppy.app</Text>
            </View>

            <Text style={styles.subh}>a place to take care of your pets! 18+</Text>
             <View style={{ flex: 1, flexDirection: "column", columnGap: 20, maxHeight: 10, alignItems:"center"}}>
              <View style={{ alignItems:"center"}}>
                <Link href="/login" style={styles.link}>already have an account?</Link>
                <Link href="/signup" style={styles.link}>need an account?</Link>
              </View>
              <View style={{ alignItems:"center"}}>
                <Link href="/login" style={styles.link}>terms of service</Link>
              <Link href="/privacy" style={styles.link}>privacy policy</Link>
              </View>
            </View>
          </View>
          
        </View>
        
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}