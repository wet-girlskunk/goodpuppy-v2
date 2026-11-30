import { useState } from "react";
import { Text, Button, StyleSheet, TextInput, Pressable } from "react-native";
import { Link } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";

const bonusStyles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10
  },
  label: {
    fontSize: 12,
  }
});

export default function SignUp() {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);

  const { signup } = useSession();

  const [name, onChangeName] = useState('E.g. Luna');

  function onContinuePress() {
    // Load then next page where u putin username and password.
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>
          What's your name?
        </Text>
        <SafeAreaView style={styles.container}>
          <Text style={bonusStyles.label}>
            Your name
          </Text>
          <TextInput style={bonusStyles.input} onChangeText={onChangeName} value={name} />
        </SafeAreaView>
        <SafeAreaView style={styles.container}>
          <Text style={bonusStyles.label}>
            Pick your avatar
          </Text>
          <Text>CHOOSE YOUR COLOR</Text>
        </SafeAreaView>
        <SafeAreaView style={styles.container}>
          <Text style={bonusStyles.label}>
            Your Role
          </Text>
          <Text>TWO BUTTONS TO CHOOSE FROM CHOOSE YOUR FATE</Text>
        </SafeAreaView>
        <Pressable onPress={onContinuePress}>
          <Text>Continue</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}