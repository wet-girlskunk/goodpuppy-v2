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
      <ScrollView style={{ flex: 1, paddingBottom: 60, }} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} >
        <View style={styles.content2} >
          <Text style={styles.title}>Ledger</Text>

          <View style={styles.ledgerContainer}>
            <Ledger />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
