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
import { useRouter } from "expo-router";
import { useSession } from "../src/session";

import { useTheme } from "../src/theme";

export default function ResetPassword() {
  const { styles, theme } = useTheme();

  const { requestPasswordReset } = useSession();
  const router = useRouter();

  const [emailError, setEmailError] = useState("");
  const [email, setEmail] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const canTryContinue = isEmailValid(email) && !sent;

  function isEmailValid(email: string) {
    return email.match(/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm); // regex yoinked from the first google result I found
  }

  function validateEmail(email: string) {
    if (email != "" && !isEmailValid(email)) {
      setEmailError("Email invalid");
    } else {
      setEmailError("");
    }
  }

  function handleEmailChange(newText: string) {
    validateEmail(newText);
    setEmail(newText);
  }

  async function onSubmitPress() {
    setSubmitError(null);
    setSubmitting(true);
    try {
      await requestPasswordReset(email.trim().toLowerCase());
      setSent(true);
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(error.message === "rate_limited" ? "too many attempts" : "something went wrong, please try again");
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
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} >
      <Pressable onPress={onBackPress}>
        <Text style={styles.link} >{"<- Back"}</Text>
      </Pressable>

      <View style={styles.signupContainer}>
        <View>
          <Text style={styles.h2}>
            Request a password reset
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>email</Text>

          <TextInput style={styles.input} placeholder="example@goodpuppy.app" value={email} onChangeText={handleEmailChange} />
          {(emailError != "") && <Text style={styles.formInputErrorMessage}>{emailError}</Text>}
          {(submitError != null) && <Text style={styles.formInputErrorMessage}>{submitError}</Text>}
          {sent && <Text style={styles.goodPoints}>we've got your request, please check your email!</Text>}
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