import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../src/theme";
import { Role } from "@goodpuppy/shared";
import { GroupSwitcher } from "./components/group-switcher";
import { useGroups } from "../../src/groups";
import Dashboard from "./components/dashboard";

export default function Home() {
  const { theme, styles } = useTheme();

  const { memberships, activeGroupId, saveActiveGroupId, activeMembership } = useGroups(); // use this to query api for /ledger?groupid=${activeGroupId}

  // temp
  const role: Role | null = activeMembership && activeMembership.role;
  const roleSubString = role && (role === "owner" ? "owner " : "pet ") || "";

  return (
    <SafeAreaView style={[styles.safe, { flex: 1 }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.ajj}
        showsVerticalScrollIndicator={false} >
        <View style={styles.thebigwrap} >
          <View>
            <Text style={styles.h2}>
              Hi, {`${activeMembership?.displayName}`}!
            </Text>

            <Text style={[styles.h3, { textAlign: "center" }]}>
              Welcome back to {`${activeMembership?.groupName}`}!
            </Text>

            <GroupSwitcher
              memberships={memberships ?? []}
              activeGroupId={activeGroupId}
              onSelect={saveActiveGroupId}
            />
          </View>

          {!!role && !!activeMembership ? (
            <Dashboard role={role} />
          ) : (
            <Text style={styles.subh}>
              Select a dynamic with the selector above! :3
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
