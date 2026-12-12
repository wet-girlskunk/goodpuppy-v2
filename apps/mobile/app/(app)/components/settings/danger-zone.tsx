import { useState } from "react";
import { Pressable, View, Text, TextInput } from "react-native";

import { ZOD_EMAIL_REGEX } from "../../../(auth)/signup-details";
import { useSession } from "../../../../src/session";
import { useGroups } from "../../../../src/groups";
import { useTheme } from "../../../../src/theme";

import PuppyModal from "../puppy-modal";
import LeaveDynamicButton from "../leave-dynamic-button";

export default function DangerZone() {
  const { styles, theme } = useTheme();
  const { signOut, requestPasswordReset } = useSession();
  const { activeMembership } = useGroups();

  const [confirmEmail, setConfirmEmail] = useState("");
  const [resetPasswordLoading, setResetPasswordLoading] = useState(false);
  const [resetPasswordError, setResetPasswordError] = useState<string | null>(null);
  const [resetPasswordRequested, setResetPasswordRequested] = useState(false);
  const [resetPasswordModalOpen, setResetPasswordModalOpen] = useState(false);

  async function onConfirmPasswordReset() {
    if (!confirmEmail.trim() || !confirmEmail.match(ZOD_EMAIL_REGEX)) {
      setResetPasswordError("please enter your email");
      return;
    }

    setResetPasswordLoading(true);
    setResetPasswordError(null);

    try {
      await requestPasswordReset(confirmEmail.trim());

      setResetPasswordModalOpen(false);
      setResetPasswordRequested(true);
      setConfirmEmail("");
      setResetPasswordLoading(false);
    } catch (e) {
      setResetPasswordLoading(false);

      if (e instanceof Error) {
        setResetPasswordError(e.message);
      } else {
        setResetPasswordError("password reset request failed");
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
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          onPress={signOut}
        >
          <Text style={styles.buttonText}>
            logout
          </Text>
        </Pressable>
      </View>

      <View style={styles.signupContainerFuck}>
        <Pressable
          style={
            resetPasswordRequested
              ? styles.disabledButton
              : ({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]
          }
          accessibilityRole="button"
          disabled={resetPasswordRequested}
          onPress={() => {
            setResetPasswordError(null);
            setResetPasswordModalOpen(true);
          }}
        >
          <Text style={styles.buttonText}>
            {resetPasswordRequested
              ? "password reset requested"
              : "reset password"}
          </Text>
        </Pressable>
      </View>

      {activeMembership &&
        <View style={styles.signupContainerFuck}>
          <LeaveDynamicButton />
        </View>
      }

      <PuppyModal open={resetPasswordModalOpen} closeModal={() => setResetPasswordModalOpen(false)} title={"reset password?"} >
        <TextInput
          style={styles.input}
          placeholder="confirm your email"
          placeholderTextColor={theme.t}
          value={confirmEmail}
          onChangeText={setConfirmEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {resetPasswordError && (
          <Text style={styles.error}>
            {resetPasswordError}
          </Text>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={onConfirmPasswordReset}
          disabled={resetPasswordLoading}
        >
          <Text style={styles.buttonText}>
            {resetPasswordLoading
              ? "requesting..."
              : "yes please"}
          </Text>
        </Pressable>
      </PuppyModal>
    </>
  )
}