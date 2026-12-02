
import { View, Text, Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import { useState } from "react";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";
import { useRouter } from "expo-router";

export default function Login() {
  const { login } = useSession();
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function onLoginPress() {
    try {
      await login(identity.trim(), password);
      router.replace("/"); // 
    }catch(e) {
      
    }
  }

  function onDevLoginPress() {
    login("test@example.com", "password");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.signupContainer}>
        <View>
          <Text style={styles.h2}>login</Text>

<TextInput style={styles.input} placeholder="email address" value={identity} onChangeText={setIdentity} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
          <View
            style={styles.loginc}>
            <TextInput style={[styles.input, styles.two]} placeholder="password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="current-password" />

            <Pressable
              style={({ pressed }) => [ styles.button, styles.login, pressed && styles.buttonPressed, ]}
              onPress={onLoginPress} accessibilityRole="button" >
              <Text style={styles.buttonText}>log in</Text>
            </Pressable>
          </View>

          {/* dev button */}
          <Pressable style={({ pressed }) => [ styles.button, pressed && styles.buttonPressed, ]} onPress={onDevLoginPress} accessibilityRole="button">
            <Text style={styles.buttonText}>dev button</Text>
          </Pressable>

          <Link style={styles.link} href="/signup">
            need an account?
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
