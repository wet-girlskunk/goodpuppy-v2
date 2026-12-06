
import { Slot } from "expo-router";
import { View } from "react-native";
import { useTheme } from "../../src/theme";

import Navbar from "./components/navbar";

function AppLayoutContent() {
  const { styles } = useTheme();

  return (
    <View style={styles.safe}>
      <Slot />

      <Navbar />
    </View>
  );
}

export default function AppLayout() {
  return <AppLayoutContent />;
}
