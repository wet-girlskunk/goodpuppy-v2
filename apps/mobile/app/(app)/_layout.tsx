import { Stack } from "expo-router";
import { useSession } from "../../src/session";

export default function AppLayout() {
  const { hasGroup } = useSession();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!hasGroup}>
        <Stack.Screen name="no-group" />
        <Stack.Screen name="join" />
      </Stack.Protected>
      <Stack.Protected guard={hasGroup}>
        <Stack.Screen name="home" />
        <Stack.Screen name="settings" />
      </Stack.Protected>
    </Stack>
  );
}