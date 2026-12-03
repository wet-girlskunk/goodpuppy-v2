import { useState } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
  Alert,
} from "react-native";

import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";


export default function SignUp() {
const { themeName } = useTheme();
const theme = themes[themeName];
const styles = createLoginStyles(theme);
const router = useRouter();
const [name, setName] = useState("");
const canContinue = name.trim().length > 0;

function onContinuePress() {
    if (!name.trim()) {
      Alert.alert("pick", "name");
      return;
    }

    router.push({
      pathname: "/signup-details",
      params: {
        name: name.trim(),
      },
    });
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.signupContainer}>

        <View>
          <Text style={styles.h2}>
            signup
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>name</Text>

          <TextInput style={styles.input} placeholder="enter name" value={name} onChangeText={setName} autoCapitalize="words" autoCorrect={false} returnKeyType="done" maxLength={30} />
        </View>
        {/* we add avatar stuff later prob */}

        <Pressable onPress={onContinuePress} disabled={!canContinue} style={({ pressed }) => [ styles.continueButton, !canContinue && styles.disabledButton, pressed && canContinue && styles.buttonPressed, ]}>
          <Text style={styles.CT}>
            continue
          </Text>
        </Pressable>

        <Text style={styles.footer}>
          footer shit
        </Text>

      </View>
    </SafeAreaView>
  );
}