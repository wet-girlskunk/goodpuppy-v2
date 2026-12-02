import {
  View,
  Text,
} from "react-native";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

export type LedgerItemProps = {
  id: string,
  reason: string,
  quant: string,
  created: string,
}

export default function LedgerItem({ quant, reason, created }: LedgerItemProps) {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  const bonusStyles = {
    legderItemContainer: {
      borderBottom: "1px solid",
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
      color: 'green',
    },
    badPoints: {
      color: 'red'
    }
  }

  const dateString = new Date(created).toLocaleString('en', { day: 'numeric', month: 'short' });

  return (
    <View style={bonusStyles.legderItemContainer}>
      <Text style={bonusStyles.ledgerItemTitle}>{reason}</Text>
      <Text style={bonusStyles.ledgerItemDescription}>{dateString}</Text>
      <Text style={(Number.parseInt(quant) >= 0) ? bonusStyles.goodPoints : bonusStyles.badPoints}>{quant}</Text>
    </View>
  )
}