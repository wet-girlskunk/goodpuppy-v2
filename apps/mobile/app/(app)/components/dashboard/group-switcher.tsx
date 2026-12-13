import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import type { GroupMembershipSummary, Role } from "@goodpuppy/shared";
import { useGroups } from "../../../../src/groups";

import { PencilIcon, TriangleDownIcon, CopyIcon } from "@primer/octicons-react";
import { useTheme } from "../../../../src/theme";

import PuppyModal from "../puppy-modal";
import EditGroupModal from "../edit-group-modal";
import * as Clipboard from "expo-clipboard";

type Props = {
  memberships: GroupMembershipSummary[];
  activeGroupId: string | null;
  onSelect: (groupId: string) => void;
};

export default function GroupSwitcher({ memberships, activeGroupId, onSelect }: Props) {
  const { theme, styles } = useTheme();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const active = memberships.find((m) => m.groupId === activeGroupId);
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const { updateGroup, getInviteCode } = useGroups();
  const [inviteCodeOpen, setInviteCodeOpen] = useState(false);
  const [inviteRole, setInviteRole] = useState<Role>("pet");
  const [inviteGenerated, setInviteGenerated] = useState(false);
  const [inviteCode, setInviteCode] = useState<string | null>(null);
  const [inviteCodeError, setInviteCodeError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function closeEditModal() {
    setEditOpen(false);
  }

  async function getCode() {
    try {
      const code = await getInviteCode(activeGroupId!, inviteRole);
      setInviteCode(`${code.slice(0, 4)}-${code.slice(4, 8)}`);
      setInviteGenerated(true);
    } catch (e) {
      if (e instanceof Error) {
        setInviteCodeError(e.message);
      } else {
        setInviteCodeError("unknown_generation_failure");
        throw e;
      }
    }
  }

  function closeInviteModal() {
    setCopied(false);
    setInviteCodeOpen(false);
    setInviteCode(null);
    setInviteGenerated(false);
  }

  return (
    <>
      <View>
        <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel={`current group ${active?.groupName ?? ""}, tap to change`} style={[styles.button, styles.width, { backgroundColor: theme.p5 }]}>
          <View style={styles.edit1}>
            <Text style={styles.linkText}>{active?.groupName ?? "no group yet"}</Text>
            <View style={{ flex: 1, flexDirection: "row", justifyContent: "flex-end", paddingRight: 8 }}>
              {active?.role === "owner" &&
                <Pressable style={styles.tinyButton} onPress={() => { setEditOpen(true); setEditName(active?.groupName); }}>
                  <Text style={styles.font}>
                    <PencilIcon verticalAlign="middle" /> edit
                  </Text>
                </Pressable>}
            </View>
            <View style={styles.linkText}>
              <TriangleDownIcon verticalAlign="middle" size={styles.link.fontSize + 8} />
            </View>
          </View>
        </Pressable>
      </View>

      <PuppyModal open={inviteCodeOpen} closeModal={closeInviteModal}>
        <View style={styles.section}>
          <Text style={styles.tits}>new invite code</Text>
          {(!inviteGenerated && !inviteCodeError) && <View style={styles.section}>
            <Text style={styles.label}>choose their role</Text>

            <View style={styles.roleContainer}>
              <Pressable onPress={() => setInviteRole("pet")} style={({ pressed }) => [styles.roleOption, inviteRole === "pet" && styles.selectedRole, pressed && styles.buttonPressed,]} accessibilityRole="radio" accessibilityState={{ checked: inviteRole === "pet" }} >
                <Text style={styles.roleEmoji}>🐶</Text>
                <Text style={[styles.roleText, inviteRole === "pet" && styles.selectedRoleText]}>pet</Text>
              </Pressable>

              <Pressable onPress={() => setInviteRole("owner")} style={({ pressed }) => [styles.roleOption, inviteRole === "owner" && styles.selectedRole, pressed && styles.buttonPressed,]} accessibilityRole="radio" accessibilityState={{ checked: inviteRole === "owner" }} >
                <Text style={styles.roleEmoji}>🐾</Text>
                <Text style={[styles.roleText, inviteRole === "owner" && styles.selectedRoleText]}>owner</Text>
              </Pressable>
            </View>
          </View>}

          {(!inviteGenerated && !inviteCodeError) && <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} onPress={getCode} accessibilityRole="button" >
            <Text style={styles.buttonText}>get code</Text>
          </Pressable>}

          {inviteGenerated && <View style={styles.section}>
            <Text style={styles.label}>your invite code, click to copy to clipboard</Text>
            <Pressable onPress={() => { Clipboard.setStringAsync(inviteCode!.toUpperCase()); setCopied(true); }}>
              <Text style={styles.inviteCodeWide}>{inviteCode?.toUpperCase()} <CopyIcon verticalAlign="middle" size={18} /></Text>
              {copied && <Text style={styles.goodPoints}>code copied to clipboard!</Text>}
            </Pressable>
          </View>}

          {inviteCodeError && <Text style={styles.error}>{inviteCodeError}</Text>}
        </View>
      </PuppyModal>

      <PuppyModal open={open} closeModal={() => setOpen(false)}>
        {memberships.map((m) => (
          <View key={m.groupId}>
            <Pressable onPress={() => { onSelect(m.groupId); setOpen(false); }} accessibilityRole="button" accessibilityState={{ selected: m.groupId === activeGroupId }} style={[styles.sheetRow, { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }]} >
              <Text style={styles.sheetText}>{m.groupName}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Pressable onPress={() => { setOpen(false); setInviteCodeOpen(true) }}>
                  <Text style={styles.inviteCode}>get invite code</Text>
                </Pressable>
                {m.groupId === activeGroupId && <Text style={styles.sheetText}>✓</Text>}
              </View>
            </Pressable>
          </View>
        ))}
        <Pressable style={styles.sheetRow} onPress={() => { setOpen(false); router.push("/create"); }}>
          <Text style={styles.sheetText}>+ create a group</Text>
        </Pressable>
        <Pressable style={styles.sheetLastRow} onPress={() => { setOpen(false); router.push("/join"); }}>
          <Text style={styles.sheetText}>+ join a group</Text>
        </Pressable>
      </PuppyModal>

      <EditGroupModal activeGroupId={activeGroupId} editOpen={editOpen} closeModal={closeEditModal} editName={editName} setEditName={setEditName} />
    </>
  );
}
