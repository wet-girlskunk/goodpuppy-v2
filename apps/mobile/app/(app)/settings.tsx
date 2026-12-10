
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";

{/*<Text style={styles.label}>
                password
              </Text>

              <TextInput
                style={styles.input}
                placeholder="change password"
                placeholderTextColor={theme.t}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />*/}

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useTheme } from "../../src/theme";
import { useGroups } from "../../src/groups";

import SettingsSection from "./components/settings-section";
import ThemeSelector from "./components/theme-selector";
import DangerZone from "./components/danger-zone";
import AccountDeletor from "./components/account-deletor";

export default function NoGroup() {
  const { theme, styles } = useTheme();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { activeMembership, updateDisplayName } = useGroups();

  const [updateError, setUpdateError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);

  async function updateDetails() {
    setUpdating(false);
    setUpdateSuccess(null);
    if (name == "") {
      setUpdateError("please provide a new display name!")
      return
    }
    if (!activeMembership) {
      setUpdateError("no active dynamic! please select one on the home page first!")
      return
    }
    setUpdateError(null);
    setUpdating(true);
    try {
      await updateDisplayName(activeMembership.groupId, name);
    } catch (e) {
      setUpdateError(e instanceof Error ? e.message : "update_details_failed")
      setUpdating(false);
      return
    } finally {
      setUpdating(false);
      setUpdateSuccess("display name updated!");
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
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.thebigwrap}>
          <ScrollView
            style={styles.HELP}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <SettingsSection title="change stuff" >
              <Text style={styles.label}>
                display name
              </Text>

              <TextInput
                style={styles.input}
                placeholder={activeMembership ? activeMembership?.displayName : "no active dynamic!"}
                placeholderTextColor={theme.t}
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.label}>
                email
              </Text>

              <TextInput
                style={styles.input}
                placeholder="currently unavailable"
                placeholderTextColor={theme.t}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />



              <View style={styles.signupContainerFuck}>
                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                  ]}
                  accessibilityRole="button"
                  onPress={updateDetails}
                  disabled={updating}
                >
                  <Text style={styles.buttonText}>
                    ok!
                  </Text>
                </Pressable>
              </View>

              <View>
                {updateSuccess && <Text style={styles.goodPoints}>{updateSuccess}</Text>}
                {updateError && <Text style={styles.error}>{updateError}</Text>}
              </View>
            </SettingsSection>


            <SettingsSection title="change theme" >
              <ThemeSelector />
            </SettingsSection>


            <SettingsSection title="danger zone">
              <DangerZone />
            </SettingsSection>


            <SettingsSection title="double danger zone" >
              <AccountDeletor />
            </SettingsSection>
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
