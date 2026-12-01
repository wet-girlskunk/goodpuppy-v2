
import {
  Text,
  View,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";

export default function NoGroup() {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, }} >
      <View style={styles.signupContainer}>

        <View>
          <Text style={styles.h2}>
            settings
          </Text>
        </View>
        
        <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center", paddingVertical: 20, paddingBottom: 100, }} showsVerticalScrollIndicator={false} >
          <View style={styles.contain2}>
            <Text style={styles.tits}>
              settings place one
            </Text>
          </View>

        </ScrollView>

      </View>
    </SafeAreaView>
  );
}
