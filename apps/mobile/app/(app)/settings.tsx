import {
  Text,
  View,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

export default function NoGroup() {
  const { themeName, setThemeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const { signOut } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.container} >
      <View style={styles.signupContainer}>

        <View>
          <Text style={styles.h2}>
            settings
          </Text>
        </View>

        <ScrollView style={styles.HELP} contentContainerStyle={styles.ajj} showsVerticalScrollIndicator={false} >

          <View style={styles.contain3}>
            <Text style={styles.tits}>
              change stuff
            </Text>

            <Text style={styles.label}>
              change username
            </Text>

            <TextInput style={styles.input} placeholder="change name" placeholderTextColor={theme.t} value={name} onChangeText={setName} />

            <Text style={styles.label}>
              change email
            </Text>

            <TextInput style={styles.input} placeholder="change email" placeholderTextColor={theme.t} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

            <Text style={styles.label}>
              change password
            </Text>

            <TextInput style={styles.input} placeholder="change password" placeholderTextColor={theme.t} value={password} onChangeText={setPassword} secureTextEntry />

            <View style={styles.signupContainerFuck}>
              <Pressable style={({ pressed }) => [ styles.button, pressed && styles.buttonPressed, ]} accessibilityRole="button" >
                <Text style={styles.buttonText}>
                  ok!
                </Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.contain3}>
            <Text style={styles.tits}>
              change theme
            </Text>

            <View style={styles.theme2}>
              {/* kinda hacky but it works.. */}
              {Object.keys(themes).map((item) => {
                const currentTheme =
                  themes[item as keyof typeof themes];

                const isSelected = themeName === item;

                return (
                  <Pressable key={item} style={({ pressed }) => [ styles.theme3, { backgroundColor: currentTheme.p, borderColor: isSelected ? theme.t : currentTheme.p, }, pressed && styles.buttonPressed, ]} onPress={() => setThemeName(item as keyof typeof themes) } >
                    <Text style={[ styles.buttonText, { color: currentTheme.t }, ]} >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.contain3}>
            <Text style={styles.tits}>
              danger zone
            </Text>

            {/* i can work on a modal for this if someone hooks it up backend wise */}
            <View style={styles.signupContainerFuck}>
              <Pressable style={({ pressed }) => [ styles.button, pressed && styles.buttonPressed, ]} accessibilityRole="button" >
                <Text style={styles.buttonText}>
                  delete account
                </Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.signupContainerFuck}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              accessibilityRole="button"
              onPress={signOut}
            >
              <Text style={styles.buttonText}>
                logout
              </Text>
            </Pressable>
          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}