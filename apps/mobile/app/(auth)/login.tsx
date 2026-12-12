
import { View, Text, Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { useSession } from "../../src/session";
import { useState } from "react";
import { useTheme } from "../../src/theme";
import { useRouter } from "expo-router";

export default function Login() {
  const { login } = useSession();
  const { theme, styles } = useTheme();

  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const router = useRouter();

  async function onLoginPress() {
    try {
      await login(identity.trim(), password);
    } catch (e) {
      if (e instanceof Error) {
        setLoginError(e.message);
      } else {
        setLoginError("unknown_login_failure");
        throw e;
      }
    }
  }

  function onBackPress() {
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.thebigwrap} >
        <Pressable onPress={onBackPress}>
          <Text style={styles.link} >{"back"}</Text>
        </Pressable>

        <View style={styles.content2}>
          <Text style={styles.tits}>login</Text>
          <View style={styles.section}></View>
          <TextInput
            style={styles.input}
            placeholder="email address"
            value={identity} onChangeText={setIdentity}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
          />
          <View style={styles.loginc}>
            <TextInput
              style={[styles.input, styles.two]}
              placeholder="password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="current-password"
              onSubmitEditing={onLoginPress}
            />
            <Pressable style={({ pressed }) => [styles.button, styles.login, pressed && styles.buttonPressed,]} onPress={onLoginPress} accessibilityRole="button" >
              <Text style={styles.buttonText}>log in</Text>
            </Pressable>
          </View>
          <View>
            <Text style={styles.error}>
              {loginError === "rate_limited" ? "too many attempts, please try again later!" : ""}
              {loginError === "invalid_credentials" ? "wrong email or password, please try again!" : ""}
              {loginError === "invalid_request" ? "missing email or password!" : ""}
              {loginError === "unknown_login_failure" ? "failed to login, please try again later!" : ""}
            </Text>
          </View>
          <Link style={styles.link} href="/signup">
            need an account?
          </Link>
          <Link style={styles.link} href="/request-password-reset">
            forgot your password?
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
