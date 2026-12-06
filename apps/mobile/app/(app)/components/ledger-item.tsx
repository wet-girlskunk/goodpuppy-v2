
import {
  View,
  Text,
} from "react-native";

import { useTheme } from "../../../src/theme";
import { useGroups } from "../../../src/groups";
import { Role } from "@goodpuppy/shared";

export type LedgerItemProps = {
  id: string;
  type: string;
  reason: string;
  quant: string;
  created: string;
  givenToName: string;
  givenByName: string;
};

export default function LedgerItem({
  quant,
  type,
  reason,
  created,
  givenToName,
  givenByName,
}: LedgerItemProps) {
  const { styles } = useTheme();
  const { activeGroup } = useGroups();

  const dateString = new Date(created).toLocaleString("en", {
    day: "numeric",
    month: "short",
  });

  const role: Role | null = activeGroup && activeGroup.role;
  const pointsText = role && role == "pet" ? // Only show "given to X" if you are an owner and thus possibly have multiple pets
    quant :
    `${quant} to ${givenToName}`

  return (
    <View style={styles.ledgerItemContainer}>
      <View>
        <Text style={styles.ledgerItemTitle}>
          {reason}
        </Text>

        <Text style={Number.parseInt(quant, 10) >= 0 ? styles.goodPoints : styles.badPoints} >
          {pointsText}
        </Text>
      </View>

      <View>
        <Text style={styles.ledgerItemDescription}>
          {dateString}
        </Text>

        <Text style={styles.ledgerItemGivenBy}>
          {type == "given" ? "From" : "By"} {givenByName}
        </Text>
      </View>
    </View>
  );
}
