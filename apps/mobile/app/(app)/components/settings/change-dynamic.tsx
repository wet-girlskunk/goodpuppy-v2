import { useState } from "react";
import { Pressable, View, Text } from "react-native";

import { useTheme } from "../../../../src/theme";
import { useGroups } from "../../../../src/groups";

import DisableableTextInput from "../disableable-text-input";

export default function ChangeDynamic() {
  const { styles, theme } = useTheme();
  const { activeGroupId, activeMembership, updateGroup } = useGroups();

  const [name, setName] = useState("");

  const canEdit = activeMembership && activeMembership.role === "owner";

  const [updateError, setUpdateError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);

  async function tryUpdateGroup() {
    setUpdating(false);
    setUpdateSuccess(null);
    if (name === "") {
      setUpdateError("please provide a new name!");
      return
    }
    if (!activeMembership) {
      setUpdateError("no active dynamic! please select one first!");
      return
    }
    setUpdateError(null);
    setUpdating(true);
    try {
      await updateGroup(activeGroupId!, name!)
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
      setUpdateSuccess("name updated!");
    }
  }

  return (
    <>
      <Text style={styles.label}>
        name of the dynamic
      </Text>

      <DisableableTextInput
        style={styles.input}
        placeholder={activeMembership ? activeMembership?.groupName : "no active dynamic!"}
        placeholderTextColor={theme.t}
        value={name}
        onChangeText={setName}
        disabled={!canEdit}
      />

      <View style={styles.signupContainerFuck}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
            !canEdit && styles.disabledButton,
          ]}
          accessibilityRole="button"
          onPress={tryUpdateGroup}
          disabled={!canEdit}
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