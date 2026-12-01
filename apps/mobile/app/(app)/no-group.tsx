
import {
  View,
  Image,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useRouter } from "expo-router";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";



export default function NoGroup() {
const theme = themes.blue;
const styles = createLoginStyles(theme);
const router = useRouter();


function onInviteCodePress() {
/*still gotta make this work */
 }

function onJoinPress() {
    router.navigate("/join");
}
function onCreatePress() {
    router.navigate("/create");
}
function superCoolDevButton() {router.navigate("/home");} /* do not deploy */

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.container}>
          <View style={styles.contain}>
          <Text style={styles.title}>you're not in any groups!</Text>

          <Text style={styles.subh}>would you like to...</Text>

          <Pressable style={styles.button} onPress={onJoinPress} accessibilityRole="button">
            <Text style={styles.buttonText}>
              join one
            </Text>
          </Pressable>

          <Pressable style={styles.button} onPress={onCreatePress} accessibilityRole="button">
            <Text style={styles.buttonText}>
              create one
            </Text>
          </Pressable>

          <Pressable style={styles.button} onPress={superCoolDevButton} accessibilityRole="button">
            <Text style={styles.buttonText}>
              riley's extra-cool dev button
            </Text>
          </Pressable>

          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
