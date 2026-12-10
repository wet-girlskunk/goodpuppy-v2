
import { useState } from "react";
import {
  Text,
  TextInput,
  Pressable,
  View,
  Image,
  Alert,
} from "react-native";

import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../src/theme";


export default function SignUp() {
  const { theme, styles } = useTheme();
  const router = useRouter();
  const [name, setName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("puppy");
  const canContinue = name.trim().length > 0;

  const avatars = [
    { id: "puppy", image: require("../../assets/images/petIcons/puppy.png") },
    { id: "kitty", image: require("../../assets/images/petIcons/kitty.png") },
    { id: "bunny", image: require("../../assets/images/petIcons/bunny.png") },
  ];

  function onContinuePress() {
    if (!name.trim()) {
      Alert.alert("pick", "name");
      return;
    }

    router.push({
      pathname: "/signup-details",
      params: {
        name: name.trim(),
        avatar: selectedAvatar,
      },
    });
  }

  function onBackPress() {
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.thebigwrap} >
        <Pressable onPress={onBackPress}>
          <Text style={styles.link} >{"back"}</Text>
        </Pressable>

        <View style={styles.content2}>
          <View>
            <Text style={styles.tits}>
              create new account
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>name</Text>

            <TextInput style={styles.input} placeholder="enter name" value={name} onChangeText={setName} autoCapitalize="words" autoCorrect={false} returnKeyType="done" maxLength={30} />
          </View>
          {/* we add avatar stuff later prob */}

          <View style={styles.section}>
            <Text style={styles.label}>choose avatar</Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 12 }}>
              {avatars.map((avatar) => {
                const selected = selectedAvatar === avatar.id;

                return (
                  <Pressable key={avatar.id} onPress={() => setSelectedAvatar(avatar.id)} style={{ borderWidth: selected ? 3 : 0, borderColor: theme.t, borderRadius: 50, padding: 3 }}>
                    <Image source={avatar.image} style={styles.ava} resizeMode="contain" />
                  </Pressable>
                );
              })}
            </View>
          </View>
          <Pressable onPress={onContinuePress} disabled={!canContinue} style={({ pressed }) => [styles.continueButton, !canContinue && styles.disabledButton, pressed && canContinue && styles.buttonPressed,]}>
            <Text style={styles.CT}>
              continue
            </Text>
          </Pressable>

          <Text style={styles.footer}>
            everything can be changed later on in the settings
          </Text>

        </View>
      </View>
    </SafeAreaView>
  );
}
