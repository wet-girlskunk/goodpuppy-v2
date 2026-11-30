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
      fontSize: 30,
      fontWeight: "bold",
      color: theme.t,
    },

    button: {
        marginTop: 20,
      backgroundColor: theme.bg
    },

    link: {
      color: theme.p,
      fontSize: 16,
    },

    input: {
      width: "100%",
      backgroundColor: theme.p,
      color: theme.text,
    },
  });
}