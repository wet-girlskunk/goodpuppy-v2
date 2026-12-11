import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../src/theme";
import { useGroups } from "../../src/groups";

import GroupSwitcher from "./components/dashboard/group-switcher";
import Dashboard from "./components/dashboard";

export default function Home() {
  const { styles } = useTheme();

  const { memberships, activeGroupId, saveActiveGroupId, activeMembership } = useGroups(); // use this to query api for /ledger?groupid=${activeGroupId}

  return (
    <SafeAreaView style={[styles.safe, { flex: 1 }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.ajj}
        showsVerticalScrollIndicator={false} >
        <View style={styles.thebigwrap2} >
          <View style={styles.fuckk}>
            <Text style={styles.h2}>
              hi, {`${activeMembership?.displayName}`}!
            </Text>

            <Text style={styles.h3}>
              welcome back to {`${activeMembership?.groupName}`}!
            </Text>

            <GroupSwitcher
              memberships={memberships ?? []}
              activeGroupId={activeGroupId}
              onSelect={saveActiveGroupId}
            />
          </View>

          {!!activeMembership ? (
            <Dashboard />
          ) : (
            <Text style={styles.subh}>
              select a dynamic with the selector above!
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}