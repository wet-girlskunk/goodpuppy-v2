
import { View, Text, ScrollView } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";

type Role = "owner" | "pet";

const sections = {
  owner: [
    { id: "1", title: "test 1" },
    { id: "2", title: "test 2" },
  ],
  pet: [
    { id: "1", title: "test 1" },
    { id: "2", title: "test 2" },
  ],
};

function Ouuu({
  title,
}: {
  title: string;
}) {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);

  return (
    <View style={styles.contain2}>
      <Text style={styles.tits}>{title}</Text>
    </View>
  );
}

function Hell({ role }: { role: Role }) {
  return (
    <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center", paddingVertical: 20, paddingBottom: 100, }}
      showsVerticalScrollIndicator={false} >
      {sections[role].map((section) => (
        <Ouuu key={section.id} title={section.title} /> ))}
    </ScrollView>
  );
}

export default function Home() {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);

  // temp
  const role: Role = "owner";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, }} >
      <View style={styles.signupContainer}>

        {/* header */}
        <View>
          <Text style={styles.h2}>
            {role === "owner" ? "owner dashboard" : "pet dashboard"}
          </Text>
        </View>

        {/* dashboard sections */}
        <Hell role={role} />

      </View>
    </SafeAreaView>
  );
}
