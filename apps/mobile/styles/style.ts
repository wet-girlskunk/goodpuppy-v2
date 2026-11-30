
import { StyleSheet } from "react-native";

export default function createLoginStyles(theme: any) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.bg,
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
    },

    title: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 30,
      fontWeight: "bold",
      color: theme.t,
    },

    button: {
      borderRadius: 4,
      marginTop: 10,
      backgroundColor: theme.p,
      padding: 12,
    },

    buttonText: {
      fontFamily: "ComicRelief_400Regular",
      color: theme.t,
      fontSize: 16,
    },

    link: {
      color: theme.p,
      fontSize: 16,
      fontFamily: "ComicRelief_400Regular",
      fontWeight: "600",
    },

    input: {
      borderRadius: 4,
      maxWidth: 450,
      height: 45,
      backgroundColor: theme.p,
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
      paddingHorizontal: 12,
      marginTop: 12,
    },

    contain: {
      flex: 1,
      width: "100%",
      maxWidth: 450,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 20,
    },

    logo: {
      width: 200,
      height: 200,
      marginBottom: 20,
      resizeMode: "contain",
    },

    subh: {
      fontSize: 16,
      textAlign: "center",
      paddingVertical: 20,
      lineHeight: 24,
    },

    // SIGNUP STYLES

    signupContainer: {
      flex: 1,
      width: "100%",
      maxWidth: 450,
      alignSelf: "center",
      paddingHorizontal: 24,
      paddingTop: 30,
      paddingBottom: 20,
    },

    signupHeader: {
      marginBottom: 35,
    },

    eyebrow: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 12,
      color: theme.p,
      marginBottom: 12,
    },

    signupTitle: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 30,
      fontWeight: "bold",
      color: theme.t,
      marginBottom: 8,
    },

    subtitle: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 15,
      color: theme.t,
    },

    section: {
      marginBottom: 32,
    },

    label: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 12,
      fontWeight: "bold",
      color: theme.t,
      marginBottom: 10,
    },

    selectedColor: {
      borderColor: theme.t,
      transform: [{ scale: 1.15 }],
    },

    roleContainer: {
      flexDirection: "row",
      gap: 12,
    },

    roleOption: {
      flex: 1,
      padding: 16,
      borderRadius: 4,
      borderWidth: 1.5,
      borderColor: theme.p,
      backgroundColor: theme.p,
      alignItems: "center",
    },

    selectedRole: {
      borderColor: theme.p,
      backgroundColor: theme.p,
    },

    roleEmoji: {
      fontSize: 30,
      marginBottom: 10,
    },

    roleText: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 16,
      fontWeight: "bold",
      color: theme.t,
    },

    selectedRoleText: {
      color: theme.t,
    },

    roleDescription: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 11,
      color: theme.t,
      marginTop: 5,
      textAlign: "center",
    },

    continueButton: {
      height: 54,
      backgroundColor: theme.p,
      borderRadius: 4,
      justifyContent: "center",
      alignItems: "center",
      marginTop: "auto",
    },

    disabledButton: {
      opacity: 0.45,
    },

    CT: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 16,
      fontWeight: "bold",
      color: theme.t,
    },

    footer: {
      fontFamily: "ComicRelief_400Regular",
      textAlign: "center",
      fontSize: 12,
      color: theme.t,
      marginTop: 15,
    },
  });
}
