import {
  ScrollView,
  View,
  Text
} from "react-native";

import { useTheme } from "../../../src/theme";

import { Role } from "@goodpuppy/shared";

import PointsTotals from "./points-totals";
import DashboardSection from "./dashboard-section";
import Ledger from "./ledger";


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
  const { styles } = useTheme();

  return (
    <View style={styles.contain2}>
      <Text style={styles.tits}>{title}</Text>
    </View>
  );
}

export default function Dashboard({ role }: { role: Role }) {
  return (
    <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center", paddingVertical: 20, paddingBottom: 100, }} showsVerticalScrollIndicator={false} >

      <PointsTotals />

      <DashboardSection title={"Latest Activity"} >
        <Ledger max={3} />
      </DashboardSection>

      {sections[role].map((section) => (
        <DashboardSection title={section.title} >
          <Ouuu key={section.id} title={`${section.title} contentttt`} />
        </DashboardSection>
      ))}
    </ScrollView>
  );
}