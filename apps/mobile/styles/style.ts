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
      marginTop: 20,
      backgroundColor: theme.p,
      transform: [{ rotate: "-4deg" }],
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
    },

    input: {
      width: 250,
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
    sectext: {
      color: "#3978D4",
      fontSize: 16,
      fontWeight: "600",
    },
  });
}