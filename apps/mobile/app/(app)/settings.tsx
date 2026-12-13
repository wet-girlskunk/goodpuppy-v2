
import {
  View,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../src/theme";

import GroupSwitcher from "./components/dashboard/group-switcher";
import SettingsSection from "./components/settings/settings-section";
import ChangeStuff from "./components/settings/change-stuff";
import ThemeSelector from "./components/settings/theme-selector";
import DangerZone from "./components/settings/danger-zone";
import AccountDeletor from "./components/settings/account-deletor";

export default function NoGroup() {
  const { styles } = useTheme();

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
            <View style={styles.settingsGroupSwitcher}>
              <GroupSwitcher />
            </View>

            <SettingsSection title="change your stuff" >
              <ChangeStuff />
            </SettingsSection>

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
