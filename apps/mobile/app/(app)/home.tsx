
import { View, Text } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

import { Role } from "@goodpuppy/shared";

import { GroupSwitcher } from "./components/group-switcher";
import { useGroups } from "../../src/groups";

import Dashboard from "./components/dashboard";

export default function Home() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  const { memberships, activeGroupId, setActiveGroupId, activeGroup } = useGroups(); // use this to query api for /ledger?groupid=${activeGroupId}

  // temp
  const role: Role | null = activeGroup && activeGroup.role;
  const roleSubString = role && (role === "owner" ? "owner " : "pet ") || "";

  console.log(roleSubString)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, }} >
      <View style={styles.signupContainer}>

        <View>
          <Text style={styles.h2}>
            {`${roleSubString}dashboard`}
          </Text>
          <GroupSwitcher
            memberships={memberships ?? []}
            activeGroupId={activeGroupId}
            onSelect={setActiveGroupId}
          />
        </View>



        {!!role && !!activeGroup ?
          <Dashboard role={role} /> :
          <Text>Select a dynamic with the selector above! :3</Text>
        }

      </View>
    </SafeAreaView>
  );
}
