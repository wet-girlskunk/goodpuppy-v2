import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { useTheme } from "../../../../src/theme";
import { useGroups } from "../../../../src/groups";

import DisableableTextInput from "../disableable-text-input";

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

export default function ChangeStuff() {
  const { styles, theme } = useTheme();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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
      setUpdating(false);
      if (e instanceof Error) {
        setUpdateError(e.message);
      } else {
        setUpdateError("update_details_failed");
        throw e;
      }
      return
    } finally {
      setUpdating(false);
      setUpdateSuccess("display name updated!");
    }
  }

  return (
    <>
      <Text style={styles.label}>
        your name{activeMembership && ` in ${activeMembership?.groupName}`}
      </Text>

      <DisableableTextInput
        style={styles.input}
        placeholder={activeMembership ? activeMembership?.displayName : "no active dynamic!"}
        placeholderTextColor={theme.t}
        value={name}
        onChangeText={setName}
        disabled={!activeMembership}
      />

      <Text style={styles.label}>
        email
      </Text>

      <DisableableTextInput
        style={styles.input}
        placeholder="currently unavailable"
        placeholderTextColor={theme.t}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        disabled={true}
      />

      <View style={styles.signupContainerFuck}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
            !activeMembership && styles.disabledButton,
          ]}
          accessibilityRole="button"
          onPress={updateDetails}
          disabled={activeMembership ? updating : true}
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
    </>
  )
}