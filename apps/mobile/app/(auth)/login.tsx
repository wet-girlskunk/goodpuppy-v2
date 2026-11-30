import { View, Text, Button } from "react-native";
import { Link } from "expo-router";
import { useSession } from "../../src/session";

export default function Login() {
  const { login } = useSession();
  return (
    <View>
      <Text>login (placeholder)</Text>
      <Button title="log in" onPress={() => login("test@example.com", "password")} />
      <Link href="/signup">need an account?</Link>
    </View>
  );
}