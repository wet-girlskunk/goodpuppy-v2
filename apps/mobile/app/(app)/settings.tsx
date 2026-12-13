import { View, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../src/theme";
import { useGroups } from "../../src/groups";

import GroupSwitcher from "./components/dashboard/group-switcher";
import SettingsSection from "./components/settings/settings-section";
import ChangeStuff from "./components/settings/change-stuff";
import ChangeDynamic from "./components/settings/change-dynamic";
import ThemeSelector from "./components/settings/theme-selector";
import DangerZone from "./components/settings/danger-zone";
import AccountDeletor from "./components/settings/account-deletor";

export default function NoGroup() {
  const { styles } = useTheme();

  const { activeMembership } = useGroups();
  const canEditDynamic = activeMembership?.role === "owner";

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          paddingBottom: 60,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.thebigwrap}>
          <ScrollView
            style={styles.HELP}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={[styles.h2, { marginBottom: 30 }]}>
              settings
            </Text>

            <View style={styles.settingsGroupSwitcher}>
              <GroupSwitcher />
            </View>

            <SettingsSection title="change your stuff" >
              <ChangeStuff />
            </SettingsSection>

            {canEditDynamic && <SettingsSection title="change dynamic stuff" >
              <ChangeDynamic />
            </SettingsSection>}

            <SettingsSection title="change theme" >
              <ThemeSelector />
            </SettingsSection>

            <SettingsSection title="danger zone">
              <DangerZone />
            </SettingsSection>

            <SettingsSection title="double danger zone" >
              <AccountDeletor />
            </SettingsSection>
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
