
import { View, Text, ScrollView } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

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

  const { memberships, activeGroupId, setActiveGroupId, activeGroup } = useGroups(); // use this to query api for /ledger?groupid=${activeGroupId}

  // temp
  const role: Role | null = activeGroup && activeGroup.role;
  const roleSubString = role && (role === "owner" ? "owner " : "pet ") || "";

  console.log(roleSubString)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, }} >
      <View style={styles.signupContainer}>

        <View>
          <Text style={styles.h2}>
            {`${roleSubString}dashboard`}
          </Text>
          <GroupSwitcher
            memberships={memberships ?? []}
            activeGroupId={activeGroupId}
            onSelect={setActiveGroupId}
          />
        </View>



        {!!role && !!activeGroup ?
          <Hell role={role} /> :
          <Text>Select a dynamic with the selector above! :3</Text>
        }

      </View>
    </SafeAreaView>
  );
}
