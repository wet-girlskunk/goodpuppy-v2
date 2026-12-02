import { useState } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
  Alert,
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
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useSession } from "../../src/session";

export default function SignUpDetails() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const bonusStyles = {
    formInputErrorMessage: {
      color: 'red',
    }
  }

  // TODO: instead validate form when:
  // - email has been touched and unfocused
  // - any time password or confirm password changes
  // - the adult button is pressed

  const styles = createLoginStyles(theme);
  const router = useRouter();
  const { name, role } = useLocalSearchParams<{ name?: string; role?: string }>();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordConfirmError, setPasswordConfirmError] = useState("");
  const [isAdult, setIsAdult] = useState(false);
  const {signup} = useSession();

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

  async function postAccount() {
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        role: role,
        email: email,
        password: password,
        passwordConfirm: passwordConfirm,
        avatar_key: "default", // TODO: this is placeholder value
        lang: "en" // TODO: this is placeholder value twoo
      })
    };

    try {
      const url = new URL(`${window.location.protocol}//${window.location.hostname}:3000/api/account/signup`);
      const response = await fetch(url, requestOptions)

      if (!response.ok) {
        Alert.alert("oops", `Something went wrong creating the account.\nResponse status: ${response.status}`);
        return false;
      }

      const result = await response.json();

      // Do something with the result here or just go on to the pairing page idk.
      //  - COOKIES!! of course... the user has to get signed in with the signup response

      router.push({
        pathname: "/",
        params: {
          role
        }
      })
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
        Alert.alert("oops", `Something went wrong creating the account.\nError: ${error.message}`);
      } else {
        throw error;
      }
    }
  }

  function onSubmitPress() {
    if (!validateForm()) return;
    if (!name ){
      setEmailError("name_not_provided");
      return;
    }
    signup(email, password, name);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>

        <ScrollView style={styles.signupContainer}>

          <View>
            <Text style={styles.h2}>
              signup part two
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>email</Text>

            <TextInput style={styles.input} placeholder="enter email" value={email} onChangeText={handleEmailChange} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect={false} />
            {(emailError != "") && <Text style={bonusStyles.formInputErrorMessage}>{emailError}</Text>}
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>password</Text>

            <TextInput style={styles.input} placeholder="********" secureTextEntry={true} value={password} onChangeText={handlePasswordChange} autoComplete="new-password" />
            {(passwordError != "") && <Text style={bonusStyles.formInputErrorMessage}>{passwordError}</Text>}
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>confirm password</Text>

            <TextInput style={styles.input} placeholder="********" secureTextEntry={true} value={passwordConfirm} onChangeText={handlePasswordConfirmChange} autoComplete="new-password" />
            {(passwordConfirmError != "") && <Text style={bonusStyles.formInputErrorMessage}>{passwordConfirmError}</Text>}
          </View>

          <View style={styles.section}>
            <Switch value={isAdult} onValueChange={setIsAdult} />

            <Text style={styles.label}>
              I am 18 years or older.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>By clicking submit, I accept the <Link href="/terms" style={styles.link}>terms</Link> and <Link href="/privacy" style={styles.link}>privacy policy</Link>.</Text>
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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}