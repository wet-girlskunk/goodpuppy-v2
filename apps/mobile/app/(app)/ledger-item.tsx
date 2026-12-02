
import {
  View,
  Text,
  type TextStyle,
  type ViewStyle,
} from "react-native";

import { themes } from "../../styles/themes";
import { useTheme } from "../../src/theme";

export type LedgerItemProps = {
  id: string;
  reason: string;
  quant: string;
  created: string;
};

export default function LedgerItem({
  quant,
  reason,
  created,
}: LedgerItemProps) {
  const { themeName } = useTheme();
  const theme = themes[themeName];

  const bonusStyles: {
    ledgerItemContainer: ViewStyle;
    ledgerItemTitle: TextStyle;
    ledgerItemDescription: TextStyle;
    goodPoints: TextStyle;
    badPoints: TextStyle;
  } = {
    ledgerItemContainer: {
      borderBottomWidth: 1,
      borderBottomColor: theme.t,
      padding: 12,
    },
    ledgerItemTitle: {
      fontSize: 16,
      fontWeight: "bold",
    },
    ledgerItemDescription: {
      fontSize: 12,
    },
    goodPoints: {
      color: "green",
    },
    badPoints: {
      color: "red",
    },
  };

  const dateString = new Date(created).toLocaleString("en", {
    day: "numeric",
    month: "short",
  });

  return (
    <View style={bonusStyles.ledgerItemContainer}>
      <Text style={bonusStyles.ledgerItemTitle}>
        {reason}
      </Text>

      <Text style={bonusStyles.ledgerItemDescription}>
        {dateString}
      </Text>

      <Text
        style={ Number.parseInt(quant, 10) >= 0 ? bonusStyles.goodPoints : bonusStyles.badPoints } >
        {quant}
      </Text>
    </View>
  );
}
