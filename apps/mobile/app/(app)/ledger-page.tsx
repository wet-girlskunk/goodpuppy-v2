import {
  View,
  Text,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../src/theme";

import Ledger from "./components/ledger";

export default function LedgerPage() {
  const { theme, styles } = useTheme();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.signupContainer}>
        <Text style={styles.title}>Ledger</Text>
        <View style={styles.ledgerContainer}>
          <Ledger />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}