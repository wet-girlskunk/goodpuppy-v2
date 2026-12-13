import { View, Text, Pressable } from "react-native";

import { useTheme } from "../../../src/theme";
import { useGroups } from "../../../src/groups";
import { useState } from "react";

import PointsModal from "./points-modal";

export default function PointsTotal({ petId, title, points }: { petId: string; title: string; points: number; }) {
  const { styles } = useTheme();
  const { activeMembership } = useGroups();

  const [open, setOpen] = useState(false);

  const isOwner = activeMembership?.role == "owner";

  return (
    <>
      <View style={styles.pointsTotalContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.tits} numberOfLines={1}>{title}</Text>
          <Text style={styles.pointTotal}>{points} points</Text>
        </View>
        {isOwner &&
          <Pressable style={styles.pointsTotalModifyButton} onPress={() => setOpen(true)}>
            <Text style={styles.what}>±</Text>
          </Pressable>
        }
      </View>

      {isOwner && <PointsModal petId={petId} open={open} closeModal={() => setOpen(false)} />}
    </>
  );
}