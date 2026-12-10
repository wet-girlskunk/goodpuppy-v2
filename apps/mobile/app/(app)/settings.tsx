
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
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import { useTheme } from "../../src/theme";
import { useGroups } from "../../src/groups";

import PuppyModal from "./components/puppy-modal";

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
  const {activeMembership, updateDisplayName} = useGroups();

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

  const [updateError, setUpdateError] = useState<string|null>(null);
  const [updating, setUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState<string|null>(null);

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

  async function updateDetails(){
    setUpdating(false);
    setUpdateSuccess(null);
    if (name=="") {
      setUpdateError("please provide a new display name!")
      return
    }
    if(!activeMembership) {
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
            <View style={styles.contain3}>
              <Text style={styles.tits}>
                change stuff
              </Text>

              <Text style={styles.label}>
                display name
              </Text>

              <TextInput
                style={styles.input}
                placeholder={activeMembership ? activeMembership?.displayName:"no active dynamic!"}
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
                {updateSuccess&&<Text style={styles.goodPoints}>{updateSuccess}</Text>}
                {updateError&&<Text style={styles.error}>{updateError}</Text>}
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
            </View>


            <View style={styles.contain3}>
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
            </View>
          </ScrollView>
        </View>
      </ScrollView>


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

      <PuppyModal open={deleteModalOpen} closeModal={() => setDeleteModalOpen(false)} title={"delete account?"} >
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
      </PuppyModal>
    </SafeAreaView>
  );
}
