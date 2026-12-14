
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
      borderWidth: 2,
      borderColor: "#fcfcfc69",
      borderRadius: 6,
      backgroundColor: theme.p,
      color: theme.bg,
      padding: 12,
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 4,
    },

    // is fine and looks good, ur overthinking it

    tinyButton: {
      borderWidth: 1,
      borderColor: "#fcfcfc69",
      borderRadius: 5,
      backgroundColor: "#ffffff",
      opacity: 0.4,
    },

    buttonPressed: {
      opacity: 0.8,
    },

    buttonText: {
      fontFamily: "ComicRelief_400Regular",
      color: theme.t,
      fontSize: 16,
      fontWeight: "bold",
    },

    link: {
      color: theme.p,
      fontSize: 16,
      fontFamily: "ComicRelief_400Regular",
      fontWeight: "600",
      paddingVertical: 20,
      maxHeight: 16,
    },

    linkText: {
      color: theme.p,
      fontSize: 16,
      fontFamily: "ComicRelief_400Regular",
      fontWeight: "600",
    },

    input: {
      maxWidth: 450,
      width: "100%",
      height: 45,
      backgroundColor: theme.p5,
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
      paddingHorizontal: 12,
      borderWidth: 2,
      borderColor: theme.p,
      borderRadius: 6,
    },

    input2: {
      textAlign: 'left',
      height: 45,
      backgroundColor: theme.p5,
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
      borderWidth: 2,
      borderColor: theme.p,
      borderRadius: 6,
    },

    disabledInput: {
      opacity: 0.45,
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

    contain5: {
      width: "100%",
      maxWidth: 600,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 20,
    },

    contain2: {
      width: "100%",
      maxWidth: 450,
      minHeight: 100,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: 20,
      marginBottom: 16,
      borderWidth: 1.5,
      borderColor: theme.p,
      borderRadius: 6,
      color: theme.bg,
      backgroundColor: theme.p,
    },

    contain3: {
      width: "100%",
      maxWidth: 450,
      minHeight: 100,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: 20,
      marginBottom: 16,
      borderWidth: 2,
      borderColor: theme.p,
      borderRadius: 6,
      backgroundColor: theme.bg,
    },

    contain4: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 10,
      marginBottom: 16,
      borderWidth: 2,
      borderColor: theme.p,
      borderRadius: 6,
    },

    pointsTotalContainer: {
      width: "100%",
      alignSelf: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      padding: 20,
      borderWidth: 1.5,
      borderColor: theme.p,
      borderRadius: 6,
      backgroundColor: theme.p,
    },

    pointsTotalModifyButton: {
      borderRadius: "50%",
      width: "45px",
      height: "45px",
      backgroundColor: theme.bg,
      justifyContent: "center",
    },

    pointsModalEasyButtonsContainer: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
    },

    pointsModalEasyButton: {
      flex: 1,
      backgroundColor: theme.p3,
    },

    pointsModalEasyButtonText: {
      textAlign: "center",
      fontFamily: "ComicRelief_400Regular",
      fontSize: 16,
      color: theme.t,
    },

    what: {
      fontSize: 20,
      color: theme.t,
      textAlign: "center",
      fontFamily: "ComicRelief_400Regular",
    },

    totalsGrid: {
      width: "100%",
      flexDirection: "row",
      alignItems: "stretch",
      gap: 12,
      flexWrap: "wrap",
    },

    totalsCardWrapper: {
      flex: 1,
      minWidth: "33%",
    },

    tits: { // TODO: more descriptive name.
      // todo: burn your house down
      fontFamily: "ComicRelief_400Regular",
      fontSize: 18,
      fontWeight: "bold",
      color: theme.t,
      textAlign: 'left',
    },

    tits2: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 14,
      fontWeight: "bold",
      color: theme.t,
      textAlign: 'center',
      paddingVertical: 40,

    },

    tits3: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 18,
      fontWeight: "bold",
      color: theme.t,
      textAlign: 'left',
      marginBottom: 20,
    },

    logo: {
      width: 200,
      height: 200,
      marginBottom: 20,
    },

    subh: {
      paddingTop: 20,
      fontSize: 16,
      textAlign: "center",
      lineHeight: 24,
      fontFamily: "ComicRelief_400Regular",
      color: theme.t,
    },

    signupContainer: {
      width: "100%",
      maxWidth: 450,
      paddingHorizontal: 24,
      paddingBottom: 20,
      flex: 1,
      minHeight: 100,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 16,
      alignSelf: "center",
    },

    signupContainerAgain: {
      width: "100%",
      maxWidth: 450,
      paddingHorizontal: 24,
      paddingTop: 30,
      paddingBottom: 20,
      flex: 1,
      borderWidth: 2,
      borderColor: theme.p,
      borderRadius: 6,
      backgroundColor: theme.bg,
    },


    signupContainerFuck: { // TODO: change this to a more descriptive name
      flex: 1,
      width: "100%",
      maxWidth: 450,
      alignSelf: "center",
      marginTop: 10,
    },

    ledgerContainer: {
      flex: 1,
      width: "100%",
      maxWidth: 450,
      alignSelf: "center",
      marginTop: 10,
      paddingBottom: 70,
    },

    inviteCode: { // TODO: change this to more descriptive name. (its used in other places than invite code location)
      fontFamily: "ComicRelief_400Regular",
      color: theme.t,
    },
    inviteCodeWide: { // TODO: change this to more descriptive name. (its used in other places than invite code location)
      fontFamily: "ComicRelief_400Regular",
      color: theme.t,
      letterSpacing: 3,
      fontSize: 15
    },

    h2: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 30,
      fontWeight: "bold",
      color: theme.t,
      marginBottom: 40,
    },

    h3: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 15,
      fontWeight: "bold",
      color: theme.t,
      marginBottom: 20,
    },

    section: {
      marginBottom: 10,
    },

    label: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 12,
      fontWeight: "bold",
      color: theme.t,
      marginTop: 20,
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
      borderRadius: 6,
      borderColor: theme.p,
      color: theme.bg,
      backgroundColor: theme.p,
      alignItems: "center",
      borderWidth: 2,
    },

    selectedRole: {
      backgroundColor: theme.bg,
      borderColor: theme.p,
      borderWidth: 2,
    },

    selectedRoleText: {
      color: theme.p,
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
      color: theme.bg,
      borderRadius: 6,
      justifyContent: "center",
      alignItems: "center",
      marginTop: "auto",
    },

    disabledButton: {
      cursor: "auto",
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


    login: {
      flex: 1,
      height: 50,
      marginVertical: 0,
      paddingVertical: 0,
      justifyContent: "center",
      alignItems: "center",
    },

    loginc: {
      flexDirection: "row",
      width: "100%",
      gap: 8,
      alignItems: "center",
      marginTop: 10,
    },

    two: {
      flex: 4,
      height: 50,
      marginVertical: 0,
    },

    ledgerItemContainer: {
      borderBottomWidth: 2,
      borderBottomColor: theme.p,
      borderStyle: "dashed",
      paddingVertical: 10,
      width: "100%",
      alignSelf: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    ledgerItemContainerLeft: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
    },

    ledgerItemIcon: {
      color: theme.t,
      paddingRight: 12,
    },

    ledgerItemTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },

    ledgerItemDescription: {
      fontSize: 12,
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },

    ledgerItemGivenBy: {
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },

    goodPoints: {
      color: theme.pos,
      fontFamily: "ComicRelief_400Regular",
    },

    badPoints: {
      color: theme.neg,
      fontFamily: "ComicRelief_400Regular",
    },

    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.3)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },

    modal: {
      width: "100%",
      cursor: "auto",
    },

    modalDescription: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 12,
      fontWeight: "bold",
      color: theme.t,
      marginBottom: 10,
    },

    sheet: {
      flexDirection: "column",
      gap: 10,
      padding: 10,
      bottom: 65,
      width: "100%",
      maxWidth: 450,
      backgroundColor: theme.bg,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: theme.p,
    },

    sheetRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 16,
      borderBottomWidth: 2,
      borderBottomColor: theme.p,
    },

    sheetText: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 16,
      color: theme.t,
    },

    sheetLastRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 16,
    },

    flex: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 10,
    },

    HELP: {
      width: "100%",
    },

    theme2: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      width: "100%",
      marginTop: 12,
    },

    theme3: {
      borderRadius: 6,
      paddingVertical: 10,
      paddingHorizontal: 12,
      alignItems: "center",
      justifyContent: "center",
      minWidth: 85,
    },

    theme4: {
      opacity: 1,
    },

    shopItemContainerContainer: {
      borderBottomWidth: 2,
      borderBottomColor: theme.p,
      borderStyle: "dashed",
    },
    shopItemContainer: {
      paddingVertical: 10,
      width: "100%",
      alignSelf: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    shopItemLabels: {
      flex: 1,
      minWidth: 0,
    },
    shopItemTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },
    shopItemDescription: {
      fontSize: 12,
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },
    shopItemPrice: {
      color: theme.pos,
      fontFamily: "ComicRelief_400Regular",
    },
    shopItemOfferedByText: {
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },

    dashboard: {
      width: "100%",
      alignItems: "center",
      paddingVertical: 20,
      paddingBottom: 100,
    },

    dashboardElement: {
      width: "100%",
      marginTop: 18,
      marginBottom: 16,
    },

    dashboardShopItemContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "flex-start",
      gap: 8,
    },

    dashboardShopItem: {
      width: "31%",
      minWidth: 0,
      minHeight: 100,
      borderWidth: 2,
      borderColor: theme.p,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      padding: 8,
    },

    dashboardShopItemText: {
      height: "100%",
      fontFamily: "ComicRelief_400Regular",
      fontSize: 14,
      color: theme.t,
      textAlign: "center",
      width: "100%",
      flexShrink: 1,
    },

    pointTotal: {
      fontFamily: "ComicRelief_400Regular",
      color: theme.t,
      width: "100%"
    },

    nav: {
      borderTopWidth: 2,
      borderColor: theme.bg,
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 999,
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
      padding: 10,
      backgroundColor: theme.p,
      elevation: 10,
    },

    navh: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 15,
      color: theme.t,
    },

    navItem: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 6,
      alignItems: "center",
      justifyContent: "center",
    },

    navItemMobile: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 11,
      borderRadius: 6,
      alignItems: "center",
      justifyContent: "center",
    },

    // ik it Looks Grey but its 50% opacity white :)
    navActive: {
      backgroundColor: "#f0eeee69",
    },

    navhActive: {
      color: theme.t,
    },

    fuuuck: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 13,
      color: theme.t,
      opacity: 0.65,
      textAlign: "center",
    },

    fuuuckAbove: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 22,
      fontWeight: "bold",
      color: theme.t,
      marginBottom: 8,
    },

    hackyLOADER: {
      width: 75,
      height: 75,
      borderRadius: 40,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 24,
    },

    loadingfullboxthingidontfuckngknow: {
      width: "100%",
      maxWidth: 300,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 40,
      paddingHorizontal: 24,
      backgroundColor: theme.bg,
    },

    ok: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center", padding: 24,
    },

    safe: {
      flex: 1,
      backgroundColor: theme.bg,
    },

    HORRIFICDANGER: {
      backgroundColor: theme.neg,
    },

    ava: {
      width: 65,
      height: 65,
      borderRadius: 50,
    },

    thebigwrap: {
      flex: 1,
      width: "100%",
      maxWidth: 500,
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "flex-start",
      padding: 20,
      gap: 20,
    },


    thebigwrap2: {
      flex: 1,
      alignSelf: "center",
      width: "100%",
      maxWidth: 500,
      padding: 20,
      gap: 20,
    },

    content: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },

    content2: {
      width: "100%",
      maxWidth: 450,
      padding: 20,
      justifyContent: "center",
      borderRadius: 6,
      borderWidth: 2,
      borderColor: theme.p,
    },

    error: {
      color: theme.neg,
      fontFamily: "ComicRelief_400Regular",
    },

    smallTextSection: {
      color: theme.t,
      fontSize: 14,
      marginBottom: 10,
    },

    font: {
      fontFamily: "ComicRelief_400Regular",
    },

    edit1: {
      flex: 1,
      flexDirection: "row",
      alignItems: "flex-end",
      justifyContent: "space-between"
    },

    petIcon: {
      width: 56,
      height: 56,
    },

    toast: {
      backgroundColor: theme.p3,
      paddingHorizontal: 12,
      paddingVertical: 6,
      margin: 4,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: theme.p,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.8,
      shadowRadius: 2,
      elevation: 5
    },

    toastContainer: {
      position: "absolute",
      bottom: 100,
      left: "50%",
      transform: [{ translateX: "-50%" }]
    },

    toastText: {
      fontFamily: "ComicRelief_400Regular",
      fontSize: 16,
      color: theme.t,
    },
    ledgerTextContainer: {
      flex: 1,
      minWidth: 0
    },

    settingsGroupSwitcher: {
      marginBottom: 16,
      maxWidth: 450,
      alignSelf: "center",
      width: "100%",
    },
  });
}
