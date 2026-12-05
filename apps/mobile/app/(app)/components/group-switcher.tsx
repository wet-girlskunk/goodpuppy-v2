import { useState } from "react";
import { View, Text, Pressable, Modal, TextInput } from "react-native";
import { useRouter } from "expo-router";
import type { GroupMembershipSummary } from "@goodpuppy/shared";
import { useGroups } from "../../../src/groups";

import { useTheme } from "../../../src/theme";

type Props = {
  memberships: GroupMembershipSummary[];
  activeGroupId: string | null;
  onSelect: (groupId: string) => void;
};

export function GroupSwitcher({ memberships, activeGroupId, onSelect }: Props) {
  const { theme, styles } = useTheme();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const active = memberships.find((m) => m.groupId === activeGroupId);
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const { updateGroup } = useGroups();

  async function doUpdateGroup() {
    await updateGroup(activeGroupId!, editName!)
  }

  return (
    <>
      <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel={`current group ${active?.groupName ?? ""}, tap to change`} style={[styles.button, { backgroundColor: theme.p5 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Text style={styles.link}>{active?.groupName ?? "no group yet"}</Text>
          {active?.role === "owner" && <Pressable onPress={() => { setEditOpen(true); setEditName(active?.groupName); }}><Text style={styles.inviteCode}>Edit</Text></Pressable>}

        </View>

        {/* arrow removed for now */}
      </Pressable>
      {/* the always visible 'select a group' or ${groupname} */}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            {/* container for options */}
            {memberships.map((m) => (
              <View key={m.groupId}>
                <Pressable onPress={() => { onSelect(m.groupId); setOpen(false); }} accessibilityRole="button" accessibilityState={{ selected: m.groupId === activeGroupId }} style={[styles.sheetRow, { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }]} >
                  <Text style={styles.sheetText}>{m.groupName}</Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    {m.role === "owner" && (
                      <Text style={styles.inviteCode}>invite code: {m.inviteCode.toUpperCase()}</Text> // this *technically* exists but adding it to schema seems to break things
                    )}
                    {m.groupId === activeGroupId && <Text style={styles.sheetText}>✓</Text>}
                  </View>
                  {/* actual selectable group */}
                </Pressable>

              </View>
            ))}
            <Pressable style={styles.sheetRow} onPress={() => { setOpen(false); router.push("/create"); }}>
              <Text style={styles.sheetText}>+ create a group</Text>
            </Pressable>
            {/* same style as actual selectable group */}
            <Pressable style={styles.sheetLastRow} onPress={() => { setOpen(false); router.push("/join"); }}>
              <Text style={styles.sheetText}>+ join a group</Text>
            </Pressable>
            {/* same style as actual selectable group */}
          </View>
        </Pressable>
      </Modal>

      <Modal visible={editOpen} transparent animationType="fade" onRequestClose={() => setEditOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setEditOpen(false)}>
          <Pressable onPress={(event) => event.stopPropagation()}>
            <View style={styles.sheet}>
              <Text style={styles.h2}>edit group</Text>
              <View style={styles.section}>
                <Text style={styles.label}>group name</Text>
                <TextInput style={styles.input} placeholder="enter group name" value={editName} onChangeText={setEditName} />
              </View>

              <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" onPress={async () => { await doUpdateGroup(); setEditOpen(false); }}>
                <Text style={styles.buttonText}>
                  ok!
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
