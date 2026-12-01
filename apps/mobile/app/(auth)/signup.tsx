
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

const ROLES = ["puppy", "owner"];

export default function SignUp() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState<string | null>(null);
  const canContinue = name.trim().length > 0 && role !== null;

  function onContinuePress() {
    if (!name.trim() && !role) {
      Alert.alert("pick", "enter name choose role");
      return;
    }

    if (!name.trim()) {
      Alert.alert("pick", "name");
      return;
    }

    if (!role) {
      Alert.alert("pick", "role");
      return;
    }

    router.push({
      pathname: "/signup-details",
      params: {
        name: name.trim(),
        role,
      },
    });
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.bg,
      }}>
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

        <View style={styles.section}>
          <Text style={styles.label}>
            role
          </Text>

          <View style={styles.roleContainer}>
            {ROLES.map((item) => (
              <Pressable
                key={item}
                onPress={() => setRole(item)}
                style={[
                  styles.roleOption,
                  role === item && styles.selectedRole,
                ]}
                accessibilityRole="radio"
                accessibilityState={{
                  checked: role === item,
                }} >
                <Text style={styles.roleEmoji}>
                  {item === "puppy" ? "🐶" : "🐾"}
                </Text>

                <Text
                  style={[
                    styles.roleText,
                    role === item && styles.selectedRoleText,
                  ]} >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable onPress={onContinuePress} disabled={!canContinue}
          style={[
            styles.continueButton,
            !canContinue && styles.disabledButton,
          ]}>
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
