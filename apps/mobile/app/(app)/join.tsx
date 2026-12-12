
import { View, Text, Pressable, TextInput, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTheme } from "../../src/theme";
import { useGroups } from "../../src/groups";
import { PetLabel, Role } from "@goodpuppy/shared";

export default function NoGroup() {
  const { theme, styles } = useTheme();
  const [role, setRole] = useState<Role | "">("");
  const [petLabel, setPetLabel] = useState<PetLabel | "">("");
  const [displayName, setDisplayName] = useState("");
  const router = useRouter();
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);
  const { joinGroup } = useGroups();

  async function onJoinPress() {
    if (role === "" || displayName === "" || petLabel === "" || inviteCode === "") return;
    setJoining(true);
    try {
      await joinGroup(inviteCode, displayName, role, petLabel);
      setJoining(false);
      router.push("/");
    } catch (e) {
      setError(e instanceof Error ? e.message : "unknown_join_failure")
    } finally {
      setJoining(false);
    }
  }

  return (
    <SafeAreaView  style={styles.safe}>
            <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          paddingBottom: 60,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled" >
      <View style={styles.signupContainer}>
        <View style={styles.thebigwrap2}>
          <Text style={styles.tits}>join group</Text>

          <View style={styles.section}>
            <Text style={styles.label}>enter code</Text>
            <TextInput style={styles.input} placeholder="enter code" value={inviteCode} onChangeText={setInviteCode} />
          </View>
          <View style={styles.section}>
            <Text style={styles.label}>display name</Text>
            <TextInput style={styles.input} placeholder="your name" value={displayName} onChangeText={setDisplayName} />
          </View>
          <View style={styles.section}>
            <Text style={styles.label}>choose ur role</Text>
            
            <View style={styles.roleContainer}>

              <Pressable onPress={() => {setRole("pet"); setPetLabel("")}} style={({ pressed }) => [styles.roleOption, role === "pet" && styles.selectedRole, pressed && styles.buttonPressed,]} accessibilityRole="radio" accessibilityState={{ checked: role === "pet" }} >
                <Text style={styles.roleEmoji}>🐶</Text>
                <Text style={[styles.roleText, role === "pet" && styles.selectedRoleText]}>pet</Text>
              </Pressable>

              <Pressable onPress={() => {setRole("owner");setPetLabel("owner")}} style={({ pressed }) => [styles.roleOption, role === "owner" && styles.selectedRole, pressed && styles.buttonPressed,]} accessibilityRole="radio" accessibilityState={{ checked: role === "owner" }} >
                <Text style={styles.roleEmoji}>🐾</Text>
                <Text style={[styles.roleText, role === "owner" && styles.selectedRoleText]}>owner</Text>
              </Pressable>
            </View>
          </View>
          {role === "pet" &&
            <View style={styles.section}>
              <Text style={styles.label}>pet label</Text>
              <View style={styles.roleContainer}>
                {(["kitty", "puppy", "bunny"] as const).map((item) => (
                  <Pressable key={item} onPress={() => setPetLabel(item)} style={({ pressed }) => [styles.roleOption, petLabel === item && styles.selectedRole, pressed && styles.buttonPressed,]} >
                    <Text style={[styles.roleText, petLabel === item && styles.selectedRoleText,]}>
                      {item}
                    </Text>
                  </Pressable>))}
              </View>
            </View>
          }

          <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} onPress={onJoinPress} accessibilityRole="button" >
            <Text style={styles.buttonText} disabled={joining}>
              ok!
            </Text>
          </Pressable>
          {error === "rate_limited" && <Text style={styles.error}>too many attempts, try again later!</Text>}
          {error === "already_a_member" && <Text style={styles.error}>you're already in this group!</Text>}
          {error === "invalid_invite_code" && <Text style={styles.error}>couldn't find that invite code, please check and try again!</Text>}
          {error === "validation_error" && <Text style={styles.error}>please check your entries and try again!</Text>}
          {error === "unknown_join_failure" && <Text style={styles.error}>failed to join group, please try again later!</Text>}
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}
