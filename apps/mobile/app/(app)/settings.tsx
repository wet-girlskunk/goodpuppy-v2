
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

export default function NoGroup() {
  const { themeName, setThemeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, }} >
      <View style={styles.signupContainer}>

        <View>
          <Text style={styles.h2}>
            settings
          </Text>
        </View>

        <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center", paddingVertical: 20, paddingBottom: 100, }} showsVerticalScrollIndicator={false} >

          <View style={styles.contain3}>
            <Text style={styles.tits}>
              change stuff
            </Text>

            <Text style={styles.label}>change username</Text>
            <TextInput style={styles.input} placeholder="change name" value={name} onChangeText={setName} />

            <Text style={styles.label}>change email</Text>
            <TextInput style={styles.input} placeholder="change email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

            <Text style={styles.label}>change password</Text>
            <TextInput style={styles.input} placeholder="change password" value={password} onChangeText={setPassword} secureTextEntry />
          </View>

          <View style={styles.contain3}>
            <Text style={styles.tits}>change theme</Text>

            {Object.keys(themes).map((item) => (
              <Pressable key={item} style={({ pressed }) => [ styles.button, themeName === item && styles.selectedRole, pressed && styles.buttonPressed, ]} onPress={() => setThemeName(item as keyof typeof themes)} >
                <Text style={styles.buttonText}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>

        </ScrollView>

      </View>
    </SafeAreaView>
  );
}
