import { useState } from "react";
import { View, Text, Pressable, Modal } from "react-native";
import { useRouter } from "expo-router";
import type { GroupMembershipSummary } from "@goodpuppy/shared";

import { themes } from "../../../styles/themes";
import createLoginStyles from "../../../styles/style";
import { useTheme } from "../../../src/theme";

type Props = {
  memberships: GroupMembershipSummary[];
  activeGroupId: string | null;
  onSelect: (groupId: string) => void;
};

export function GroupSwitcher({ memberships, activeGroupId, onSelect }: Props) {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const active = memberships.find((m) => m.groupId === activeGroupId);
  const styles = createLoginStyles(theme);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`current group ${active?.name ?? ""}, tap to change`}
        style={[styles.button, { backgroundColor: theme.p5 }]}
      >
        <Text style={styles.link}>{active?.name ?? "no group yet"}</Text>
        <Text style={styles.link}>V</Text>
      </Pressable>{/* the always visible 'select a group' or ${groupname} */}

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>{/* container for options */}
            {memberships.map((m) => (
              <Pressable
                key={m.groupId}
                onPress={() => { onSelect(m.groupId); setOpen(false); }}
                accessibilityRole="button"
                accessibilityState={{ selected: m.groupId === activeGroupId }}
                style={styles.sheetRow}
              >
                <Text style={styles.sheetText}>{m.name}</Text>
                {m.groupId === activeGroupId && <Text style={styles.sheetText}>✓</Text>}{/* actual selectable group */} 
              </Pressable> 
            ))}
            <Pressable style={styles.sheetRow} onPress={() => { setOpen(false); router.push("/create"); }}>
              <Text style={styles.sheetText}>+ create a group</Text>
            </Pressable> {/* same style as actual selectable group */}
            <Pressable style={styles.sheetRow} onPress={() => { setOpen(false); router.push("/join"); }}>
              <Text style={styles.sheetText}>+ join a group</Text>
            </Pressable> {/* same style as actual selectable group */}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}