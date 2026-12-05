import PointsTotal from "./points-total";
import { useGroups } from "../../../src/groups";
import { useLedgers } from "../../../src/ledgers";
import { useTheme } from "../../../src/theme";
import { View } from "react-native";

export default function PointsTotals() {
  const { activeGroup } = useGroups();
  const {totals} = useLedgers()
  const { styles } = useTheme();

  const isPet = activeGroup?.role == "pet";

  // tmp mocked data
  const allYourPetsPoints = [
    {
      membershipId: "3cc9af7d-3a92-4a0a-8179-4706287769ea",
      name: "Pet 2",
      total: "2222"
    },
    {
      membershipId: "b7f3598c-f9cc-4f5a-a2c6-b4c014999cf2",
      name: "Pet 1",
      total: "1121"
    }
  ];
  if (!totals) {
    return null; // or a loading placeholder — totals hasn't loaded yet
  }
  if (isPet) {
    const mine = totals[0];
    return <PointsTotal title="Your points" points={mine ? Number.parseInt(mine.total) : 0} />;
  }
  return (
    <View style={styles.totalsGrid}>
      {totals.map((pet) => (
        <View key={pet.membershipId} style={styles.totalsCardWrapper}>
          <PointsTotal title={pet.name} points={Number.parseInt(pet.total)} />
        </View>
      ))}
    </View>
  );
}