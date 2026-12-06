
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
  const { theme, styles, themeName, setTheme } = useTheme();

  const {
    signOut,
    deleteAccount,
    requestPasswordReset,
  } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [resetPasswordModalOpen, setResetPasswordModalOpen] =
    useState(false);

  const [deleteModalOpen, setDeleteModalOpen] =
    useState(false);

  const [resetPasswordError, setResetPasswordError] =
    useState<string | null>(null);

  const [resetPasswordLoading, setResetPasswordLoading] =
    useState(false);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] =
    useState<string | null>(null);

  const [confirmEmail, setConfirmEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [resetPasswordRequested, setResetPasswordRequested] =
    useState(false);

  async function onConfirmPasswordReset() {
    if (!confirmEmail.trim()) {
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
    } catch (e) {
      setResetPasswordError(
        e instanceof Error
          ? e.message
          : "password reset request failed"
      );
    } finally {
      setResetPasswordLoading(false);
    }
  }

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
      setDeleteError(
        e instanceof Error
          ? e.message
          : "delete_account_failed"
      );

      setDeleting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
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

            <View style={styles.contain3}>
              <Text style={styles.tits}>
                change stuff
              </Text>

              <Text style={styles.label}>
                username
              </Text>

              <TextInput
                style={styles.input}
                placeholder="change name"
                placeholderTextColor={theme.t}
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.label}>
                email
              </Text>

              <TextInput
                style={styles.input}
                placeholder="change email"
                placeholderTextColor={theme.t}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={styles.label}>
                password
              </Text>

              <TextInput
                style={styles.input}
                placeholder="change password"
                placeholderTextColor={theme.t}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              <View style={styles.signupContainerFuck}>
                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                  ]}
                  accessibilityRole="button"
                  onPress={() => {
                  }}
                >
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
                {Object.keys(themes).map((item) => {
                  const currentTheme =
                    themes[item as keyof typeof themes];

                  const isSelected = themeName === item;

                  return (
                    <Pressable
                      key={item}
                      style={({ pressed }) => [
                        styles.theme3,
                        {
                          backgroundColor: currentTheme.p,
                          borderColor: isSelected
                            ? theme.t
                            : currentTheme.p,
                        },
                        pressed && styles.buttonPressed,
                      ]}
                      onPress={() =>
                        setTheme(item as keyof typeof themes)
                      }
                    >
                      <Text
                        style={[
                          styles.buttonText,
                          { color: currentTheme.t },
                        ]}
                      >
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
            </View>

            {/* LOGOUT */}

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

            <Text style={styles.tits}>
              double danger zone!
            </Text>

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

          </ScrollView>
        </View>
      </ScrollView>


      <Modal
        visible={resetPasswordModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setResetPasswordModalOpen(false)
        }
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setResetPasswordModalOpen(false)}
        >
          <Pressable
            style={styles.modal}
            onPress={() => {}}
          >
            <View style={styles.sheet}>
              <Text style={styles.tits}>
                reset password?
              </Text>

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
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* DELETE ACCOUNT MODAL */}

      <Modal
        visible={deleteModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteModalOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setDeleteModalOpen(false)}
        >
          <Pressable
            style={styles.modal}
            onPress={() => {}}
          >
            <View style={styles.sheet}>
              <Text style={styles.tits}>
                delete account?
              </Text>

              <Text style={styles.label}>
                this can't be undone, and you will be removed
                from all dynamics and signed out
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

              <Pressable
                style={({ pressed }) => [
                  styles.sheetRow,
                  styles.HORRIFICDANGER,
                  pressed && styles.buttonPressed,
                ]}
                onPress={onConfirmDelete}
                disabled={deleting}
              >
                <Text style={styles.buttonText}>
                  {deleting
                    ? "deleting..."
                    : "yes, delete my account"}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

    </SafeAreaView>
  );
}
