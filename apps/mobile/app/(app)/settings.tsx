import {
  Text,
  View,
  ScrollView,
  TextInput,
  Pressable,
  Modal,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import { useTheme } from "../../src/theme";

export default function NoGroup() {
  const DEFAULT_RESET_PASSWORD_BUTTON_TEXT = "reset password";
  const RESET_PASS_REQUESTED_BUTTON_TEXT = "password reset requested"

  const { theme, styles, themeName, setTheme } = useTheme();
  const { signOut, deleteAccount, requestPasswordReset } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetPasswordModalOpen, setResetPasswordModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [resetPasswordError, setResetPasswordError] = useState<string | null>(null);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [confirmEmail, setConfirmEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [resetPasswordButtonText, setResetPasswordButtonText] = useState(DEFAULT_RESET_PASSWORD_BUTTON_TEXT)
  const [canResetPassword, setCanResetPassword] = useState(true);

  // TODO: make this validate it's actually your email cuz now we are just assuming that it is
  //   so the user could possibly *think* their email is getting reset even though its not if they make a typo
  async function onConfirmPasswordReset() {
    try {
      await requestPasswordReset(confirmEmail);
      setResetPasswordModalOpen(false);
      setResetPasswordButtonText(RESET_PASS_REQUESTED_BUTTON_TEXT);
      setCanResetPassword(false);
    } catch (e) {
      if (e instanceof Error) {
        setResetPasswordError(e.message);
      } else {
        setResetPasswordError("password reset request failed")
      }
      setResetPasswordButtonText(DEFAULT_RESET_PASSWORD_BUTTON_TEXT);
      setCanResetPassword(true);
    }
  }

  async function onConfirmDelete(password: string) {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteAccount(password);
    } catch (e) {
      setDeleteError(e instanceof Error ? e.message : "delete_account_failed");
      setDeleting(false);
    }
  }

  return (
    <SafeAreaView style={styles.container} >
      <View style={styles.signupContainer} >

        <ScrollView style={styles.HELP} contentContainerStyle={styles.ajj} showsVerticalScrollIndicator={false} >

          <View style={styles.contain3}>
            <Text style={styles.tits}>
              change stuff
            </Text>

            <Text style={styles.label}>
              username
            </Text>

            <TextInput style={styles.input} placeholder="change name" placeholderTextColor={theme.t} value={name} onChangeText={setName} />

            <Text style={styles.label}>
              email
            </Text>

            <TextInput style={styles.input} placeholder="change email" placeholderTextColor={theme.t} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

            <Text style={styles.label}>
              password
            </Text>

            <TextInput style={styles.input} placeholder="change password" placeholderTextColor={theme.t} value={password} onChangeText={setPassword} secureTextEntry />

            <View style={styles.signupContainerFuck}>
              <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" >
                <Text style={styles.buttonText}>
                  ok!
                </Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.contain3}>
            <Text style={styles.tits}>
              change theme
            </Text>

            <View style={styles.theme2}>
              {/* kinda hacky but it works.. */}
              {Object.keys(themes).map((item) => {
                const currentTheme =
                  themes[item as keyof typeof themes];

                const isSelected = themeName === item;

                return (
                  <Pressable key={item} style={({ pressed }) => [styles.theme3, { backgroundColor: currentTheme.p, borderColor: isSelected ? theme.t : currentTheme.p, }, pressed && styles.buttonPressed,]} onPress={() => setTheme(item as keyof typeof themes)}>
                    <Text style={[styles.buttonText, { color: currentTheme.t },]} >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.contain3}>
            <Text style={styles.tits}>
              danger zone
            </Text>

            <View style={styles.signupContainerFuck}>
              <Pressable style={canResetPassword ? ({ pressed }) => [styles.button, pressed && styles.buttonPressed,] : styles.disabledButton} accessibilityRole="button" onPress={() => canResetPassword && setResetPasswordModalOpen(true)} >
                <Text style={styles.buttonText}>
                  {resetPasswordButtonText}
                </Text>
              </Pressable>
            </View>

            <Text style={styles.tits}>
              double danger zone!
            </Text>

            <View style={styles.signupContainerFuck}>
              <Pressable style={({ pressed }) => [styles.button, styles.HORRIFICDANGER, pressed && styles.buttonPressed,]} accessibilityRole="button" onPress={() => setDeleteModalOpen(true)} >
                <Text style={styles.buttonText}>
                  delete account
                </Text>
              </Pressable>
            </View>
          </View>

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

        </ScrollView>

        <Modal visible={resetPasswordModalOpen} transparent animationType="fade" onRequestClose={() => setResetPasswordModalOpen(false)}>
          <Pressable style={styles.modalBackdrop} onPress={() => setResetPasswordModalOpen(false)}>
            <Pressable style={styles.modal}>
              <View style={styles.sheet}>
                <Text style={styles.tits}>reset password?</Text>
                <TextInput style={styles.input} placeholder="confirm your email" placeholderTextColor={theme.t} value={confirmEmail} onChangeText={setConfirmEmail} />
                {resetPasswordError && <Text style={styles.error}>{resetPasswordError}</Text>}
                <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={onConfirmPasswordReset}>
                  <Text style={styles.buttonText}>yes please</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>

        <Modal visible={deleteModalOpen} transparent animationType="fade" onRequestClose={() => setDeleteModalOpen(false)}>
          <Pressable style={styles.modalBackdrop} onPress={() => setDeleteModalOpen(false)}>
            <Pressable style={styles.modal}>
              <View style={styles.sheet}>
                <Text style={styles.tits}>delete account?</Text>
                <Text style={styles.label}>this can't be undone, and you will be removed from all dynamics and signed out</Text>
                {deleteError && <Text style={styles.error}>{deleteError}</Text>}
                <TextInput style={styles.input} placeholder="confirm your password" placeholderTextColor={theme.t} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
                <Pressable style={({ pressed }) => [styles.sheetRow, styles.HORRIFICDANGER, pressed && styles.buttonPressed]} onPress={() => onConfirmDelete(confirmPassword)} disabled={deleting}>
                  <Text style={styles.buttonText}>{deleting ? "deleting..." : "yes, delete my account"}</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      </View>
    </SafeAreaView>
  );
}