import {
  View,
  Text,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../src/theme";

import Ledger from "./components/ledger";

export default function LedgerPage() {
  const { theme, styles } = useTheme();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Transactions</Text>
        <View style={styles.signupContainerFuckA}>
          <Ledger />
        </View>
      </View>
    </SafeAreaView>
  )
}