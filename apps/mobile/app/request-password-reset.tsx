
import { useState } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useSession } from "../src/session";
import { useTheme } from "../src/theme";

export default function ResetPassword() {
  const { styles } = useTheme();
  const { requestPasswordReset } = useSession();
  const router = useRouter();

  const [emailError, setEmailError] = useState("");
  const [email, setEmail] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const canTryContinue =
    isEmailValid(email) && !sent && !submitting;

  function isEmailValid(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateEmail(email: string) {
    if (email !== "" && !isEmailValid(email)) {
      setEmailError("Email invalid");
    } else {
      setEmailError("");
    }
  }

  function handleEmailChange(newText: string) {
    validateEmail(newText);
    setEmail(newText);
    setSubmitError(null);
  }

  async function onSubmitPress() {
    setSubmitError(null);
    setSubmitting(true);

    try {
      await requestPasswordReset(email.trim().toLowerCase());
      setSent(true);
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(
          error.message === "rate_limited"
            ? "too many attempts, please try again later!"
            : "something went wrong, please try again"
        );
      } else {
        setSubmitError("request_password_reset_failed");
        throw error;
      }
    } finally {
      setSubmitting(false);
    }
  }

  function onBackPress() {
    router.back();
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
            placeholder="email address"
            value={email}
            onChangeText={handleEmailChange}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
          />

          <View style={{ marginTop: 8 }}>
            <Text style={styles.error}>
              {emailError !== "" ? emailError : ""}
              {submitError !== null ? submitError : ""}
              {sent
                ? "we've got your request, please check your email!"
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
                {submitting ? "sending..." : "submit"}
              </Text>
            </Pressable>
          </View>

          <View style={{ marginTop: 16 }}>
            <Pressable onPress={onBackPress}>
              <Text style={styles.link}>back to login</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
