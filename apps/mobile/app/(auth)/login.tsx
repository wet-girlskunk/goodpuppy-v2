import { View, Text, Button, TextInput } from "react-native";
import { Link } from "expo-router";
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import { useState } from "react";
import createLoginStyles from "../../styles/loginStyles";


export default function Login() {
  const { login } = useSession();
{/* probably replace with user first then fallback to blue */}
  const theme = themes.blue;
  const styles = createLoginStyles(theme);
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>login</Text>
      <View style={styles.button}>
        <TextInput style={styles.input} placeholder="email address" value={identity} onChangeText={setIdentity} autoCapitalize="none" keyboardType="email-address" autoComplete="email"/>
        <TextInput style={styles.input} placeholder="password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="current-password"/>
        <Button title="log in" onPress={() => login(identity.trim(), password)} />
      </View>

      {/* dev button */}
      <View style={styles.button}>
        <Button title="log in" onPress={() => login("test@example.com", "password")} />
      </View>

      <Link style={styles.link} href="/signup">need an account?</Link>
    </View>
  );
}