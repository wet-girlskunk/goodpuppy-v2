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
      width: "100%",
      backgroundColor: theme.p,
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
      padding: 12,
    },
  });
}