import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { ComicRelief_400Regular } from "@expo-google-fonts/comic-relief";
import { ComicRelief_700Bold } from "@expo-google-fonts/comic-relief";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SessionProvider, useSession } from "../src/session";
import { GroupsProvider } from "../src/groups";
import { LedgersProvider } from "../src/ledgers";
import { ThemeProvider } from "../src/theme";
import { RewardsProvider } from "../src/rewards";
import { ToastsProvider } from "../src/toasts";

const queryClient = new QueryClient();

function RootNavigator() {
  const { status } = useSession();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={status === "signed_out"}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={status === "signed_in"}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={status === "loading"}>
        <Stack.Screen name="loading" />
      </Stack.Protected>
    </Stack>
  );
}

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
        <ThemeProvider>
          <GroupsProvider>
            <LedgersProvider>
              <RewardsProvider>
                <SafeAreaProvider>
                  <ToastsProvider>
                    <RootNavigator />
                  </ToastsProvider>
                </SafeAreaProvider>
              </RewardsProvider>
            </LedgersProvider>
          </GroupsProvider>
        </ThemeProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
}