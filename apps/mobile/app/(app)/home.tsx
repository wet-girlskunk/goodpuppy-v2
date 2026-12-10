import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useTheme } from "../../src/theme";
import { Role } from "@goodpuppy/shared";
import GroupSwitcher from "./components/dashboard/group-switcher";
import { useGroups } from "../../src/groups";
import Dashboard from "./components/dashboard";
import PuppyModal from "./components/puppy-modal";

export default function Home() {
  const { theme, styles } = useTheme();

  const { memberships, activeGroupId, saveActiveGroupId, activeMembership, leaveGroup } = useGroups(); // use this to query api for /ledger?groupid=${activeGroupId}

  const [leaveModalOpen, setLeaveModalOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [leaveError, setLeaveError] = useState<string | null>(null);

  // temp
  const role: Role | null = activeMembership && activeMembership.role;
  const roleSubString = role && (role === "owner" ? "owner " : "pet ") || "";

  async function onConfirmLeave() {
    if (!activeGroupId) {
      setLeaveError("no active dynamic!");
      return;
    }
    setLeaveError(null);
    setLeaving(true);
    try {
      await leaveGroup(activeGroupId);
      setLeaveModalOpen(false);
    } catch (e) {
      setLeaveError(e instanceof Error ? e.message : "leave_group_failed");
    } finally {
      setLeaving(false);
    }
  }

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

            {!!activeMembership && (
              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  styles.HORRIFICDANGER,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => {
                  setLeaveError(null);
                  setLeaveModalOpen(true);
                }}
              >
                <Text style={styles.buttonText}>
                  leave dynamic
                </Text>
              </Pressable>
            )}
          </View>

          {!!role && !!activeMembership ? (
            <Dashboard role={role} />
          ) : (
            <Text style={styles.subh}>
              select a dynamic with the selector above!
            </Text>
          )}
        </View>
      </ScrollView>

      <PuppyModal open={leaveModalOpen} closeModal={() => setLeaveModalOpen(false)} title={"leave dynamic?"} >
        <Text style={styles.label}>
          you'll be removed from {`${activeMembership?.groupName}`}!
        </Text>

        {leaveError && (
          <Text style={styles.error}>
            {leaveError}
          </Text>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.HORRIFICDANGER,
            pressed && styles.buttonPressed,
          ]}
          onPress={onConfirmLeave}
          disabled={leaving}
        >
          <Text style={styles.buttonText}>
            {leaving ? "leaving..." : "yes, leave"}
          </Text>
        </Pressable>
      </PuppyModal>
    </SafeAreaView>
  );
}