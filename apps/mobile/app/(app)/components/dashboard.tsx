import {
  Text,
  View
} from "react-native";

import { Role } from "@goodpuppy/shared";

import { useTheme } from "../../../src/theme";
import PointsTotals from "./points-totals";
import DashboardSection from "./dashboard-section";
import Ledger from "./ledger";

export default function Dashboard({ role }: { role: Role }) {
    const { styles } = useTheme();
  return (
    <View style={{ width: "100%", alignItems: "center", paddingVertical: 20, paddingBottom: 100, }} >

      <PointsTotals />

      <DashboardSection title={"Latest Activity"} >
        <Ledger max={3} />
      </DashboardSection>

      <DashboardSection title={"Shop"} >
        <Text style={styles.tits2}>There will be a beautiful shop here at some point.</Text>
      </DashboardSection>

      <DashboardSection title={"Your partners"} >
        <Text style={styles.tits2}>This will have your lovely partners at some point. :3</Text>
      </DashboardSection>
    </View>
  );
}