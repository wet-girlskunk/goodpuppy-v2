
import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { HeartIcon, GiftIcon } from '@primer/octicons-react'

import { Role } from "@goodpuppy/shared";
import { useGroups } from "../../../src/groups";
import { useTheme } from "../../../src/theme";

export type LedgerItemProps = {
  id: string;
  type: "given" | "redemption";
  reason: string;
  quant: string;
  created: string;
  givenToName: string;
  givenByName: string;
};

const LEDGER_ICON_SIZE = 20;

export default function LedgerItem({
  quant,
  type,
  reason,
  created,
  givenToName,
  givenByName,
}: LedgerItemProps) {
  const { styles } = useTheme();
  const { activeMembership } = useGroups();

  const [showFull, setShowFull] = useState(false);
  const [latchShowFull, setLatchShowFull] = useState(false);

  const dateString = new Date(created).toLocaleString("en", {
    day: "numeric",
    month: "short",
  });
  const createdAt = new Date(created).toLocaleString("en", {
    hour: "numeric",
    minute: "numeric"
  })

  const role: Role | null = activeMembership && activeMembership.role;
  const pointsText = role && role == "pet" ?
    quant :
    `${quant} to ${givenToName}`

  return (
    <View style={styles.ledgerItemContainer}>
      <View style={styles.ledgerItemContainerLeft}>
        <View style={styles.ledgerItemIcon}>
          {
            type == "given" ?
              <HeartIcon verticalAlign="middle" size={LEDGER_ICON_SIZE} /> :
              <GiftIcon verticalAlign="middle" size={LEDGER_ICON_SIZE} />
          }
        </View>

        <View style={styles.ledgerTextContainer}>
          <Text style={styles.ledgerItemTitle} numberOfLines={5}>
            {reason}
          </Text>

          <Text style={Number.parseInt(quant, 10) >= 0 ? styles.goodPoints : styles.badPoints} >
            {pointsText}
          </Text>
        </View>
      </View>

      <View>
        <Pressable onHoverIn={() => setShowFull(true)} onHoverOut={() => setShowFull(false)} onPress={() => (setLatchShowFull((v) => !v))}>
          <Text style={styles.ledgerItemDescription}>
            {dateString}
            {(showFull || latchShowFull) && ` ${createdAt}`}
          </Text>
        </Pressable>
        <Text style={styles.ledgerItemGivenBy}>
          {type == "given" ? "from" : "by"} {givenByName}
        </Text>
      </View>
    </View>
  );
}
