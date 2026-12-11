import { View } from "react-native";

import { useTheme } from "../../../src/theme";

import DashboardSection from "./dashboard/dashboard-section";
import PointsTotals from "./points-totals";
import Ledger from "./ledger";
import DashboardShop from "./dashboard/dashboard-shop";
import DashboardPartners from "./dashboard/dashboard-partners";
import LeaveDynamicButton from "./leave-dynamic-button";

export const LEDGER_ITEMS_SHOWN_ON_DASHBOARD = 3;

export default function Dashboard() {
  const { styles } = useTheme();

  return (
    <View style={styles.dashboard} >
      <DashboardSection>
        <PointsTotals />
      </DashboardSection>

      <DashboardSection title={"latest activity"} >
        <Ledger max={LEDGER_ITEMS_SHOWN_ON_DASHBOARD} />
      </DashboardSection>

      <DashboardSection title={"shop"} >
        <DashboardShop />
      </DashboardSection>

      <DashboardSection title={"your partners"} >
        <DashboardPartners />
        <LeaveDynamicButton />
      </DashboardSection>
    </View>
  );
}