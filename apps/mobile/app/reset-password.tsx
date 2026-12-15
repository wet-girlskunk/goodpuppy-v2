
import { useState } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { useTheme } from "../src/theme";
import { useSession } from "../src/session";

export default function ResetPassword() {
  const { styles } = useTheme();
  const { confirmPasswordReset } = useSession();

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordConfirmError, setPasswordConfirmError] = useState("");

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [reset, setReset] = useState(false);

  const { token: rawToken } = useLocalSearchParams<{
    token?: string | string[];
  }>();

  const token = Array.isArray(rawToken) ? rawToken[0] : rawToken;

  const canTryContinue =
    password !== "" &&
    passwordConfirm !== "" &&
    isPasswordValid(password) &&
    isPasswordsMatch(password, passwordConfirm) &&
    !!token &&
    !submitting &&
    !reset;

  function isPasswordValid(password: string) {
    return /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/.test(password);
  }

  function validatePassword(password: string) {
    if (password !== "" && !isPasswordValid(password)) {
      const errors: string[] = [];

      if (password.length < 8) {
        errors.push("Must be at least 8 characters");
      }
      if (!/[a-z]/.test(password)) {
        errors.push("Must contain at least one lowercase letter (a-z)");
      }
      if (!/[A-Z]/.test(password)) {
        errors.push("Must contain at least one uppercase letter (A-Z)");
      }
      if (!/[0-9]/.test(password)) {
        errors.push("Must contain at least one digit (0-9)");
      }
      if (!/[#?!@$%^&*-]/.test(password)) {
        errors.push("Must contain at least one special character (#?!@$%^&*-)");
      }

      setPasswordError(errors.join("\n"));
    } else {
      setPasswordError("");
    }
  }

  function handlePasswordChange(newText: string) {
    validatePassword(newText);

    if (passwordConfirm !== "") {
      validatePasswordConfirm(newText, passwordConfirm);
    }

    setPassword(newText);
  }

  function isPasswordsMatch(password: string, passwordConfirm: string) {
    return password === passwordConfirm;
  }

  function validatePasswordConfirm(
    password: string,
    passwordConfirm: string
  ) {
    if (
      passwordConfirm !== "" &&
      !isPasswordsMatch(password, passwordConfirm)
    ) {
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

    return (
      isPasswordValid(password) &&
      isPasswordsMatch(password, passwordConfirm)
    );
  }

  async function onSubmitPress() {
    if (!token || submitting) return;

    setSubmitError(null);

    if (!validateForm()) {
      setSubmitError("invalid entry");
      return;
    }

    setSubmitting(true);

    try {
      await confirmPasswordReset(token, password);
      setReset(true);

      setTimeout(() => {
        router.replace("/login");
      }, 2000);
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(
          error.message === "rate_limited"
            ? "too many attempts, please try again later!"
            : "something went wrong, please try again"
        );
      } else {
        setSubmitError("change_password_failed");
        throw error;
      }
    } finally {
      setSubmitting(false);
    }
  }


  if (!token) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.thebigwrap}>
          <Pressable onPress={() => router.replace("/")}>
            <Text style={styles.link}>{"back"}</Text>
          </Pressable>

          <View style={styles.content2}>
            <Text style={styles.tits}>reset password</Text>

            <View style={styles.section} />

            <Text style={styles.error}>
              no token provided! please request a password reset email
              and click the link in your email.
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.thebigwrap}>
        <Pressable onPress={() => router.replace("/")}>
          <Text style={styles.link}>{"back"}</Text>
        </Pressable>

        <View style={styles.content2}>
          <Text style={styles.tits}>reset password</Text>

          <View style={styles.section} />

          <TextInput
            style={styles.input}
            placeholder="password"
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry
            autoComplete="new-password"
          />

          {passwordError !== "" && (
            <Text style={styles.error}>{passwordError}</Text>
          )}

          <View style={{ marginTop: 16 }}>
            <TextInput
              style={styles.input}
              placeholder="confirm password"
              value={passwordConfirm}
              onChangeText={handlePasswordConfirmChange}
              secureTextEntry
              autoComplete="new-password"
            />
          </View>

          {passwordConfirmError !== "" && (
            <Text style={styles.error}>{passwordConfirmError}</Text>
          )}

          <View style={{ marginTop: 8 }}>
            <Text style={styles.error}>
              {submitError !== null ? submitError : ""}
              {reset
                ? "password reset successfully! redirecting to login..."
                : ""}
            </Text>
          </View>

          <View style={[styles.loginc, { marginTop: 24 }]}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.login,
                pressed && styles.buttonPressed,
                !canTryContinue && styles.disabledButton,
              ]}
              onPress={onSubmitPress}
              disabled={!canTryContinue}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>
                {submitting ? "submitting..." : "submit"}
              </Text>
            </Pressable>
          </View>

          <View style={{ marginTop: 16 }}>
            <Pressable onPress={() => router.replace("/login")}>
              <Text style={styles.link}>back to login</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
