import PointsTotal from "./points-total";
import { useGroups } from "../../../src/groups";
import { useLedgers } from "../../../src/ledgers";
import { useTheme } from "../../../src/theme";
import { View } from "react-native";

export default function PointsTotals() {
  const { activeMembership } = useGroups();
  const { totals } = useLedgers()
  const { styles } = useTheme();

  if (!totals || !activeMembership) {
    return null;
  }
  if (activeMembership.role === "pet") {
    const mine = totals.find((t) => t.membershipId === activeMembership.membershipId);
    return <PointsTotal petId={activeMembership.membershipId} title="your points" points={mine ? Number.parseInt(mine.total) : 0} />;
  }
  return (
    <View style={styles.totalsGrid}>
      {totals.map((pet) => (
        <View key={pet.membershipId} style={[styles.totalsCardWrapper, totals.length > 1 && { maxWidth: "49%" }]}>
          <PointsTotal petId={pet.membershipId} title={pet.name} points={Number.parseInt(pet.total)} />
        </View>
      ))}
    </View>
  );
}