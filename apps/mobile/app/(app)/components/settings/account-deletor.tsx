import { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";

import { useSession } from "../../../../src/session";
import { useTheme } from "../../../../src/theme";

import PuppyModal from "../puppy-modal";

export default function AccountDeletor() {
  const { deleteAccount } = useSession();
  const { styles, theme } = useTheme();

  const [confirmPassword, setConfirmPassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  async function onConfirmDelete() {
    if (!confirmPassword) {
      setDeleteError("please enter your password");
      return;
    }

    setDeleting(true);
    setDeleteError(null);

    try {
      await deleteAccount(confirmPassword);
    } catch (e) {
      setDeleting(false);

      if (e instanceof Error) {
        setDeleteError(e.message);
      } else {
        setDeleteError("delete_account_failed");
        throw e;
      }
    }
  }

  return (
    <>
      <View style={styles.signupContainerFuck}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.HORRIFICDANGER,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          onPress={() => {
            setDeleteError(null);
            setConfirmPassword("");
            setDeleteModalOpen(true);
          }}
        >
          <Text style={styles.buttonText}>
            delete account
          </Text>
        </Pressable>
      </View>


      <PuppyModal open={deleteModalOpen} closeModal={() => setDeleteModalOpen(false)} title={"delete account?"} >
        <Text style={styles.label}>
          this can't be undone, and you will be removed
          from all dynamics and signed out!!!!
        </Text>

        {deleteError && (
          <Text style={styles.error}>
            {deleteError}
          </Text>
        )}

        <TextInput
          style={styles.input}
          placeholder="confirm your password"
          placeholderTextColor={theme.t}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <Pressable style={({ pressed }) => [styles.button, styles.HORRIFICDANGER, pressed && styles.buttonPressed,]} onPress={onConfirmDelete} disabled={deleting} >
          <Text style={styles.buttonText}>
            {deleting
              ? "deleting..."
              : "yes, delete my account"}
          </Text>
        </Pressable>
      </PuppyModal>
    </>
  )
}