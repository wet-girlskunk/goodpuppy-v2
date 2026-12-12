// password
// confirm password
// submit button

import { useState } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { useTheme } from "../src/theme";
import { useSession } from "../src/session";

export default function ResetPassword() {
  const { styles, theme } = useTheme();
  const { confirmPasswordReset } = useSession();

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordConfirmError, setPasswordConfirmError] = useState("");

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [reset, setReset] = useState(false);

  const { token: rawToken } = useLocalSearchParams<{ token?: string | string[] }>();
  const token = Array.isArray(rawToken) ? rawToken[0] : rawToken;

  async function resetPassword(newPassword: string) { return {} } // TODO: replace with actual networking

  if (!token) return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} >
      <View style={styles.signupContainer}>
        <View>
          <Text style={styles.h2}>
            No token provided! Please request a password reset email, and click the link in your email. Alertnatively, copy and paste the full URL into your browser
          </Text>
        </View>
      </View>
    </SafeAreaView>
  )

  const canTryContinue =
    password != "" &&
    passwordConfirm != "" &&
    isPasswordValid(password) &&
    isPasswordsMatch(password, passwordConfirm);

  // ----- Password -----
  function isPasswordValid(password: string) {
    // Requires:
    // - at least 8 characters
    // - at least one uppercase English letter
    // - at least one lowercase English letter
    // - at least one digit
    // - at least one special character
    return password.match(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/); // regex yoinked from the first google result I found.
  }

  function validatePassword(password: string) {
    if (password != "" && !isPasswordValid(password)) {
      let errors: string[] = [];
      if (password.length < 8) {
        errors.push("Must be at least 8 characters");
      }
      if (!password.match(/[a-z]/)) {
        errors.push("Must contain at least one lowercase Latin character (a-z)")
      }
      if (!password.match(/[A-Z]/)) {
        errors.push("Must contain at least one uppercase Latin character (A-Z)")
      }
      if (!password.match(/[0-9]/)) {
        errors.push("Must contain at least one digit (0-9)")
      }
      if (!password.match(/[#?!@$%^&*-]/)) {
        errors.push("Must contain at least one special character (#?!@$%^&*-)")
      }
      setPasswordError(errors.join("\n"));
    } else {
      setPasswordError("");
    }
  }

  function handlePasswordChange(newText: string) {
    validatePassword(newText);
    if (passwordConfirm != "") { // passwordConfirm validation depends on password so lets check that too if its been filled in.
      validatePasswordConfirm(newText, passwordConfirm);
    }
    setPassword(newText);
  }

  // ----- passwordConfirm -----
  function isPasswordsMatch(password: string, passwordConfirm: string) {
    return password == passwordConfirm;
  }

  function validatePasswordConfirm(password: string, passwordConfirm: string) {
    if (passwordConfirm != "" && !isPasswordsMatch(password, passwordConfirm)) {
      setPasswordConfirmError("Passwords don't match");
    } else {
      setPasswordConfirmError("");
    }
  }

  function handlePasswordConfirmChange(newText: string) {
    validatePasswordConfirm(password, newText);
    setPasswordConfirm(newText);
  }

  function validateForm() {
    validatePassword(password);
    validatePasswordConfirm(password, passwordConfirm);

    return (!!(isPasswordValid(password) && isPasswordsMatch(password, passwordConfirm)));
  }

  async function onSubmitPress() {
    if (!token) return;
    setSubmitError(null);
    setSubmitting(true);
    if (!validateForm) {
      setSubmitError("Invalid entry");
      return
    }
    try {
      await confirmPasswordReset(token, password);
      setReset(true);
      setTimeout(() => router.replace("/login"), 2000);
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(error.message === "rate_limited" ? "too many attempts" : "something went wrong, please try again");
      } else {
        setSubmitError("change_password_failed");
        throw error;
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} >
      <View style={styles.signupContainer}>
        <View>
          <Text style={styles.h2}>
            Reset password
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>password</Text>

          <TextInput style={styles.input} placeholder="********" secureTextEntry={true} value={password} onChangeText={handlePasswordChange} autoComplete="new-password" />
          {(passwordError != "") && <Text style={styles.error}>{passwordError}</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>confirm password</Text>

          <TextInput style={styles.input} placeholder="********" secureTextEntry={true} value={passwordConfirm} onChangeText={handlePasswordConfirmChange} autoComplete="new-password" />
          {(passwordConfirmError != "") && <Text style={styles.error}>{passwordConfirmError}</Text>}
          {(submitError != null) && <Text style={styles.formInputErrorMessage}>{submitError}</Text>}
          {reset && <Text style={styles.goodPoints}>Password reset, redirecting to home...</Text>}

        </View>

        <Pressable onPress={onSubmitPress} disabled={!canTryContinue}
          style={[
            styles.continueButton,
            !canTryContinue && styles.disabledButton,
          ]}>
          <Text style={styles.CT}>
            submit
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  )
}