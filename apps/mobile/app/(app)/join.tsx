
import { View, Text, Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";
import { useGroups } from "../../src/groups";
import { PetLabel, Role } from "@goodpuppy/shared";

export default function NoGroup() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const [role, setRole] = useState<Role | "">("");
  const [petLabel, setPetLabel] = useState<PetLabel | "">("");
  const [displayName, setDisplayName] = useState("");
  const router = useRouter();
  const [inviteCode, setInviteCode] = useState("");
  const { joinGroup } = useGroups();

  async function onJoinPress() {
    if (role === "" || displayName === "" || petLabel === "" || inviteCode === "") {
      //error here
      return;
    }
    await joinGroup(inviteCode, displayName, role, petLabel);
    router.push("/");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.signupContainer}>
        <View>
          <Text style={styles.h2}>join group</Text>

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

              <Pressable onPress={() => setRole("pet")} style={({ pressed }) => [styles.roleOption, role === "pet" && styles.selectedRole, pressed && styles.buttonPressed,]} accessibilityRole="radio" accessibilityState={{ checked: role === "pet" }} >
                <Text style={styles.roleEmoji}>🐶</Text>
                <Text style={[styles.roleText, role === "pet" && styles.selectedRoleText]}>pet</Text>
              </Pressable>

              <Pressable onPress={() => setRole("owner")} style={({ pressed }) => [styles.roleOption, role === "owner" && styles.selectedRole, pressed && styles.buttonPressed,]} accessibilityRole="radio" accessibilityState={{ checked: role === "owner" }} >
                <Text style={styles.roleEmoji}>🐾</Text>
                <Text style={[styles.roleText, role === "owner" && styles.selectedRoleText]}>owner</Text>
              </Pressable>
            </View>
          </View>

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

          <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} onPress={onJoinPress} accessibilityRole="button" >
            <Text style={styles.buttonText}>
              ok!
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
