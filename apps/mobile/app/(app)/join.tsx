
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
  const [codeError, setCodeError] = useState("");
  const [codeValid, setCodeValid] = useState(false);
  const { joinGroup, getInviteRole } = useGroups();
  const invalidEntries = (inviteCode.length !== 9 && inviteCode.length !== 8) || !displayName || role === "" || petLabel === "" || joining || !codeValid;

  async function onJoinPress() {
    if (petLabel === "") {
      setError("please select a label!");
      return
    }
    const normalisedLabel = role === "pet" ? petLabel : "owner";
    setJoining(true);
    try {
      const secretlyActualCode = inviteCode.replace('-', '');
      await joinGroup(secretlyActualCode, displayName, normalisedLabel);
      setJoining(false);
      router.push("/");
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("unknown_join_failure");
        throw e;
      }
    } finally {
      setJoining(false);
    }
  }
  async function getInviteCodeRole(code: string) {
    try {
      const secretlyActualCode = code.replace('-', '');
      const role = await getInviteRole(secretlyActualCode);
      setCodeValid(true)
      if (role) setRole(role);
      if (role === "owner") setPetLabel("owner");
    } catch (e) {
      setRole("");
      setPetLabel("")
      setCodeValid(false)
      if (e instanceof Error) {
        setCodeError(e.message === "invite_not_found" ? "invite not found!" : "invite validation error, please ask for a new code!");
      } else {
        setCodeError("unknown_validation_error");
        throw e;
      }
    }
  }

  async function handleInviteUpdate(newText: string) {
    setInviteCode(newText);
    setError("")
    const secretlyActualCode = newText.replace('-', '');
    if (secretlyActualCode.length === 8) {
      setCodeError("");
      await getInviteCodeRole(secretlyActualCode);
    } else {
      setRole("");
      setCodeValid(false);
      setCodeError("invite code must be 8 characters!")
      setPetLabel("")
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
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
              <TextInput style={styles.input} placeholder="enter code" value={inviteCode} onChangeText={handleInviteUpdate} />
              {codeError !== "" && <Text style={styles.error}>{codeError}</Text>}
              {codeValid && <Text style={styles.goodPoints}>code is valid! you'll join as a{role === "pet" ? " pet" : "n owner"}</Text>}
            </View>
            <View style={styles.section}>
              <Text style={styles.label}>display name</Text>
              <TextInput style={styles.input} placeholder="your name" value={displayName} onChangeText={setDisplayName} />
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

            <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, invalidEntries && styles.disabledButton]} onPress={onJoinPress} accessibilityRole="button" disabled={invalidEntries} >
              <Text style={styles.buttonText}>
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
