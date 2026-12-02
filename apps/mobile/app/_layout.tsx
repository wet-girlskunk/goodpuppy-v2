import { Redirect, Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider, useSession } from "../src/session";
import { useFonts } from "expo-font";
import { ComicRelief_400Regular } from "@expo-google-fonts/comic-relief";
import { ComicRelief_700Bold } from "@expo-google-fonts/comic-relief";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Loading from "./loading";
import { GroupsProvider } from "../src/groups";

const queryClient = new QueryClient();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    ComicRelief_400Regular,
    ComicRelief_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <GroupsProvider>
        <SafeAreaProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(app)" />
          </Stack>
        </SafeAreaProvider>
        </GroupsProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
}