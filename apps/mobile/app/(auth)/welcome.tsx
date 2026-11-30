import { View, Image, Text, StyleSheet, Pressable, Alert } from "react-native";
import { useRouter } from 'expo-router';
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/loginStyles";

const bonusStyles = StyleSheet.create({
  tinyLogo: {
    width: 50,
    height: 50,
  },
  subHeader: {
    fontSize: 16,
  }
});

export default function Welcome() {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);
  const router = useRouter();


  function onSignUpPress() {
    router.navigate('/signup');
  }

  function onInviteCodePress() {
    // To implement
  }

  function onLoginPress() {
    router.navigate('/login');
  }

  return (
    <View style={styles.container}>
      <Image style={bonusStyles.tinyLogo} alt="hello" source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }} />
      <Text style={styles.title}>
        Welcome to GoodPuppy
      </Text>
      <Text style={bonusStyles.subHeader}>
        A place for pets: earn PuppyPoints, redeem rewards, and keep score together.
      </Text>
      <Pressable onPress={onSignUpPress}>
        <Text>You can press me</Text>
      </Pressable>
      <Pressable onPress={onInviteCodePress}>
        <Text>Please push my button~ (not impemented yet)</Text>
      </Pressable>
      <Pressable onPress={onLoginPress}>
        <Text>I already have an account.</Text>
      </Pressable>
    </View>
  )
}
