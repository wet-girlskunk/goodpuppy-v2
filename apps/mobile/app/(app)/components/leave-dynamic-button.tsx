import { useState } from "react";
import { Pressable, Text } from "react-native";

import { useGroups } from "../../../src/groups";
import { useTheme } from "../../../src/theme";

import PuppyModal from "./puppy-modal";

export default function LeaveDynamicButton() {
  const { styles } = useTheme();
  const { activeMembership, activeGroupId, leaveGroup } = useGroups();

  const [leaveModalOpen, setLeaveModalOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [leaveError, setLeaveError] = useState<string | null>(null);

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
      if (e instanceof Error) {
        setLeaveError(e.message);
      } else {
        setLeaveError("leave_group_failed");
        throw e;
      }
    } finally {
      setLeaving(false);
    }
  }

  return (
    <>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          styles.HORRIFICDANGER,
          pressed && styles.buttonPressed,
          !activeMembership && styles.disabledButton,
        ]}
        onPress={() => {
          setLeaveError(null);
          setLeaveModalOpen(true);
        }}
        disabled={!activeMembership}
      >
        <Text style={styles.buttonText}>
          leave {activeMembership ? activeMembership.groupName : "dynamic"}
        </Text>
      </Pressable>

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
    </>
  )
}