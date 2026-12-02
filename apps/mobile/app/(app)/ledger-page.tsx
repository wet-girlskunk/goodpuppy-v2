import {
  View,
  Text,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

import Ledger from "./ledger";

export default function LedgerPage() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.container}>
        <Text style={styles.title}>Ledger</Text>

        <Text style={styles.subh}>Everything that you have achieved.</Text>

        <View style={styles.container}>
          <Ledger />
        </View>
      </View>
    </SafeAreaView>
  )
}