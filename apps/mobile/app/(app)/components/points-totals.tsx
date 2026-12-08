import PointsTotal from "./points-total";
import { useGroups } from "../../../src/groups";
import { useLedgers } from "../../../src/ledgers";
import { useTheme } from "../../../src/theme";
import { View } from "react-native";

export default function PointsTotals() {
  const { activeMembership } = useGroups();
  const { totals } = useLedgers()
  const { styles } = useTheme();

  const isPet = activeMembership?.role == "pet";

  if (!totals) {
    return null; // or a loading placeholder — totals hasn't loaded yet
  }
  if (isPet) {
    const petId = totals[0].membershipId;
    const mine = totals[0];
    return <PointsTotal petId={petId} title="Your points" points={mine ? Number.parseInt(mine.total) : 0} />;
  }
  return (
    <View style={styles.totalsGrid}>
      {totals.map((pet) => (
        <View key={pet.membershipId} style={styles.totalsCardWrapper}>
          <PointsTotal petId={pet.membershipId} title={pet.name} points={Number.parseInt(pet.total)} />
        </View>
      ))}
    </View>
  );
}