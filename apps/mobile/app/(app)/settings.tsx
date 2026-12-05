import {
  Text,
  View,
  ScrollView,
  TextInput,
  Pressable,
  Modal,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import { useTheme } from "../../src/theme";

export default function NoGroup() {
  const { theme, styles, themeName, setTheme } = useTheme();
  const { signOut, deleteAccount } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [confirmPassword, setConfirmPassword] = useState("");

  async function onConfirmDelete(password: string){
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteAccount(password);
    } catch (e) {
      setDeleteError(e instanceof Error ? e.message : "delete_account_failed");
      setDeleting(false);
    }
  }

  return (
    <SafeAreaView style={styles.container} >
      <View style={styles.signupContainer} >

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
              <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" >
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
                  <Pressable key={item} style={({ pressed }) => [styles.theme3, { backgroundColor: currentTheme.p, borderColor: isSelected ? theme.t : currentTheme.p, }, pressed && styles.buttonPressed,]} onPress={() => setTheme(item as keyof typeof themes)}>
                    <Text style={[styles.buttonText, { color: currentTheme.t },]} >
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
              <Pressable style={({ pressed }) => [styles.button, styles.HORRIFICDANGER, pressed && styles.buttonPressed,]} accessibilityRole="button" onPress={() => setDeleteModalOpen(true)} >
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
        <Modal visible={deleteModalOpen} transparent animationType="fade" onRequestClose={() => setDeleteModalOpen(false)}>
          <Pressable style={styles.backdrop} onPress={() => setDeleteModalOpen(false)}>
            <Pressable onPress={(event) => event.stopPropagation()}>
              <View style={styles.sheet}>
                <Text style={styles.tits}>delete account?</Text>
                <Text style={styles.label}>this can't be undone, and you will be removed from all dynamics and signed out</Text>
                {deleteError && <Text style={styles.error}>{deleteError}</Text>}
                <TextInput style={styles.input} placeholder="confirm your password" placeholderTextColor={theme.t} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry></TextInput>
                <Pressable style={({ pressed }) => [styles.sheetRow, styles.HORRIFICDANGER, pressed && styles.buttonPressed]} onPress={()=>onConfirmDelete(confirmPassword)} disabled={deleting}>
                  <Text style={styles.buttonText}>{deleting ? "deleting..." : "yes, delete my account"}</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      </View>
    </SafeAreaView>
  );
}