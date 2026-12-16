import { useState } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
  Switch,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import {
  Link,
  useLocalSearchParams,
  useRouter
} from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../src/theme";
import { useSession } from "../../src/session";

// should be identical to backend email regex -- https://zod.dev/api?id=emails#emails
export const ZOD_EMAIL_REGEX = /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i

export default function SignUpDetails() {
  const { theme, styles } = useTheme();

  // TODO: instead validate form when:
  // - email has been touched and unfocused
  // - any time password or confirm password changes
  // - the adult button is pressed

  const router = useRouter();
  const { name, role } = useLocalSearchParams<{ name?: string; role?: string }>();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordConfirmError, setPasswordConfirmError] = useState("");
  const [isAdult, setIsAdult] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { signup } = useSession();
  const [signingUp, setSigningUp] = useState(false);

  const canTryContinue =
    isAdult &&
    email != "" &&
    password != "" &&
    passwordConfirm != "" &&
    isEmailValid(email) &&
    isPasswordValid(password) &&
    isPasswordsMatch(password, passwordConfirm);

  // ----- Email -----
  function isEmailValid(email: string) {
    return email.match(ZOD_EMAIL_REGEX);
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

  // ----- the rest -----
  function validateForm() {
    validateEmail(email);
    validatePassword(password);
    validatePasswordConfirm(password, passwordConfirm);

    return (!!(isAdult && isEmailValid(email) && isPasswordValid(password) && isPasswordsMatch(password, passwordConfirm)));
  }

  async function onSubmitPress() {
    if (!validateForm()) return;
    if (!name) {
      setEmailError("name_not_provided");
      return;
    }
    setSigningUp(true);
    try {
      await signup(email.toLowerCase(), password, name);
    } catch (e) {
      if (e instanceof Error) {
        setSubmitError(e.message);
      } else {
        setSubmitError("unknown_signup_failure");
        throw e;
      }
    } finally {
      setSigningUp(false);
    }
  }

  function onBackPress() {
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.content}>
          <Pressable onPress={onBackPress}>
            <Text style={styles.link} >{"back"}</Text>
          </Pressable>

          <View style={styles.thebigwrap}>
            <View style={styles.content2} >
              <View>
                <Text style={styles.tits}>
                  signup part two
                </Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>email</Text>

                <TextInput style={styles.input} placeholder="enter email" value={email} onChangeText={handleEmailChange} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect={false} />
                {(emailError != "") && <Text style={styles.error}>{emailError}</Text>}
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
              </View>

              <View style={{ ...styles.section, flexDirection: "row", alignItems: "center" }}>
                <Switch value={isAdult} onValueChange={setIsAdult} />

                <Text style={{ ...styles.label, marginTop: 10, marginLeft: 10, fontSize: 14, fontWeight: "bold", textDecorationLine: "underline" }}>
                  I am 18 years or older.
                </Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>By clicking submit, I accept the <Link href="/terms" style={styles.link}>terms</Link> and <Link href="/privacy" style={styles.link}>privacy policy</Link>.</Text>
              </View>

              <Pressable onPress={onSubmitPress} disabled={!canTryContinue||signingUp}
                style={[
                  styles.continueButton,
                  !canTryContinue && styles.disabledButton,
                ]}>
                <Text style={styles.CT}>
                  submit
                </Text>
              </Pressable>
              <View>
                <Text style={styles.error}>
                  {submitError === "rate_limited" ? "too many attempts, please try again later!" : ""}
                  {submitError === "email_in_use" && (
                    <>
                      email already in use, please use another or{" "}
                      <Link style={styles.link} href="/request-password-reset">reset your password</Link>
                      {" "}if you've forgotten it!
                    </>
                  )}
                  {submitError === "validation_error" ? "something went wrong signing up, please check your details and try again" : ""}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}