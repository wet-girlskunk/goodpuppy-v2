
import { View, Text, ScrollView } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

import DynamicDropdown from './dynamic-dropdown'; // WIP to show off the component pls remove

import { Role } from "@goodpuppy/shared";

import { GroupSwitcher } from "./components/group-switcher";
import { useGroups } from "../../src/groups";

import { useState } from "react";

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
  const { themeName } = useTheme();
  const theme = themes[themeName];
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
        <Ouuu key={section.id} title={section.title} />))}
    </ScrollView>
  );
}

export default function Home() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  const { memberships } = useGroups();
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null); // use this to query api for /ledger?groupid=${activeGroupId}

  // temp
  const role: Role = "owner";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, }} >
      <View style={styles.signupContainer}>

        <View>
          <Text style={styles.h2}>
            {role === "owner" ? "owner dashboard" : "pet dashboard"}
          </Text>
          <DynamicDropdown /> {/* pls remove when done showing off component */}
          <GroupSwitcher 
            memberships={memberships ?? []}
            activeGroupId={activeGroupId}
            onSelect={setActiveGroupId}
          /> {/*riley group switcher from never finished app*/}
        </View>



        <Hell role={role} />

      </View>
    </SafeAreaView>
  );
}
