
import { View, Text, Pressable, TextInput } from "react-native";
import { Link } from "expo-router";
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import { useState } from "react";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";


export default function Login() {
  const { login } = useSession();
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>login</Text>
        <TextInput style={styles.input} placeholder="email address" value={identity} onChangeText={setIdentity} autoCapitalize="none" keyboardType="email-address" autoComplete="email"/>
        <TextInput style={styles.input} placeholder="password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="current-password"/>
        <Pressable style={styles.button} onPress={() => login(identity.trim(), password)}>
          <Text style={styles.buttonText}>log in</Text>
        </Pressable>

      {/* dev button */}
      <Pressable style={styles.button} onPress={() => login("test@example.com", "password")}>
        <Text style={styles.buttonText}>dev button</Text>
      </Pressable>
      <Link style={styles.link} href="/signup">need an account?</Link>
    </View>
  );
}
