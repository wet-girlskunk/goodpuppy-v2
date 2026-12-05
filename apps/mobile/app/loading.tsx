import { View, ActivityIndicator, Text } from "react-native";
import { useTheme } from "../src/theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Loading() {
  const { theme, styles } = useTheme();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.ok} >
        <View
          style={styles.loadingfullboxthingidontfuckngknow}>
          <View style={styles.hackyLOADER}>
            { /* this isnt too hacky right... */}
            <ActivityIndicator size="large" color={theme.p} style={{ transform: [{ scale: 2 }] }} />
          </View>

          <Text style={styles.fuuuckAbove}>Loading...</Text>

          <Text style={styles.fuuuck}>
            Just a moment, getting things ready!!
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
