
import {
  View,
  Text,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../src/theme";

import Ledger from "./components/ledger";

export default function LedgerPage() {
  const { styles } = useTheme();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={{
          flex: 1,
          paddingTop: 20,
          paddingBottom: 60,
        }}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content2}>
          <Text style={styles.tits}>
            Ledger
          </Text>

          <Ledger />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
