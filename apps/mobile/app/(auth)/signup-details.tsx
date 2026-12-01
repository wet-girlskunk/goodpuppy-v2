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

export default function SignUpDetails() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const router = useRouter();
  const { name, role } = useLocalSearchParams<{ name?: string; role?: string }>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [isAdult, setIsAdult] = useState(false);
  const canContinue = isAdult && emailValid() && passwordValid() && passwordsMatch(); // TODO: email & pw validation

  function emailValid() {
    return email.match(/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm); // regex yoinked from the first google result I found
  }

  function passwordValid() {
    // Requires:
    // - at least 8 characters
    // - at least one uppercase English letter
    // - at least one lowercase English letter
    // - at least one digit
    // - at least one special character
    return password.match(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/); // regex yoinked from the first google result I found.

    // Sure would be nice if we could extract what exactly is missing and display it to the user here.
    //   maybe just split up all the regex parts and track an error state in the signup form.
  }

  function passwordsMatch() {
    return password == passwordConfirm;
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
        pathname: "/pair",
        params: {
          role
        }
      })
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
        Alert.alert("oops", `Something went wrong creating the account.\nError: ${error.message}`);
      }
    }
  }

  function onSubmitPress() {
    // validations

    postAccount();
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.bg,
      }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>

        <ScrollView style={styles.signupContainer}>

          <View>
            <Text style={styles.h2}>
              signup part two
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>email</Text>

            <TextInput style={styles.input} placeholder="enter email" value={email} onChangeText={setEmail} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect={false} />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>password</Text>

            <TextInput style={styles.input} placeholder="********" secureTextEntry={true} value={password} onChangeText={setPassword} autoComplete="new-password" />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>confirm password</Text>

            <TextInput style={styles.input} placeholder="********" secureTextEntry={true} value={passwordConfirm} onChangeText={setPasswordConfirm} autoComplete="new-password" />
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

          <Pressable onPress={onSubmitPress} disabled={!canContinue}
            style={[
              styles.continueButton,
              !canContinue && styles.disabledButton,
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