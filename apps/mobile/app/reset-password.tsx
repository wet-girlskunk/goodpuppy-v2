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

import { useTheme } from "../src/theme";

export default function ResetPassword() {
  const { styles, theme } = useTheme();

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordConfirmError, setPasswordConfirmError] = useState("");

  async function resetPassword(newPassword: string) { return {} } // TODO: replace with actual networking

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
    if (!validateForm()) return;
    await resetPassword(password);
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
          {(passwordError != "") && <Text style={styles.formInputErrorMessage}>{passwordError}</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>confirm password</Text>

          <TextInput style={styles.input} placeholder="********" secureTextEntry={true} value={passwordConfirm} onChangeText={handlePasswordConfirmChange} autoComplete="new-password" />
          {(passwordConfirmError != "") && <Text style={styles.formInputErrorMessage}>{passwordConfirmError}</Text>}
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