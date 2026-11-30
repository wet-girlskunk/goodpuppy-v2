import { View, Text, Button } from "react-native";
import { Link } from "expo-router";
import { useSession } from "../../src/session";

export default function SignUp() {
  const { signup } = useSession();
  return (
    <View>
      <Text>login (placeholder)</Text>
      <Button title="sign up" onPress={() => signup("test@example.com", "password", "name")} />
    </View>
  );
}