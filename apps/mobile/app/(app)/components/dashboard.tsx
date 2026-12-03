import {
  ScrollView,
  View,
  Text
} from "react-native";

import { useTheme } from "../../../src/theme";
import { themes } from "../../../styles/themes";
import createLoginStyles from "../../../styles/style";

import { Role } from "@goodpuppy/shared";

import PointsTotals from "./points-totals";


const sections = {
  owner: [
    { id: "1", title: "test 1" },
    { id: "2", title: "test 2" },
  ],
  pet: [
    { id: "1", title: "test 1" },
    { id: "2", title: "test 2" },
  ],
};

function Ouuu({ title }: { title: string; }) {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  return (
    <View style={styles.contain2}>
      <Text style={styles.tits}>{title}</Text>
    </View>
  );
}

export default function Dashboard({ role }: { role: Role }) {
  return (
    <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center", paddingVertical: 20, paddingBottom: 100, }}
      showsVerticalScrollIndicator={false} >

      <PointsTotals />

      {sections[role].map((section) => (
        <Ouuu key={section.id} title={section.title} />))}
    </ScrollView>
  );
}