
import {
  View,
  Text,
} from "react-native";

import { useTheme } from "../../../src/theme";

export type LedgerItemProps = {
  id: string;
  reason: string;
  quant: string;
  created: string;
  givenToName: string;
  givenByName: string;
};

export default function LedgerItem({
  quant,
  reason,
  created,
  givenToName,
  givenByName,
}: LedgerItemProps) {
  const { styles } = useTheme();

  const dateString = new Date(created).toLocaleString("en", {
    day: "numeric",
    month: "short",
  });

  return (
    <View style={styles.ledgerItemContainer}>
      <Text style={styles.ledgerItemTitle}>
        From {givenByName} for {reason}
      </Text>

      <Text style={styles.ledgerItemDescription}>
        {dateString}
      </Text>

      <Text style={Number.parseInt(quant, 10) >= 0 ? styles.goodPoints : styles.badPoints} >
        {quant} to {givenToName}
      </Text>
    </View>
  );
}
