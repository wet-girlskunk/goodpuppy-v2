import { View, Text, Pressable, Modal, TextInput } from "react-native";

import { useTheme } from "../../../src/theme";
import { useGroups } from "../../../src/groups";
import { useState } from "react";
import { useLedgers } from "../../../src/ledgers";

export default function PointsTotal({ petId, title, points }: { petId: string; title: string; points: number; }) {
  const { styles } = useTheme();
  const { activeGroup } = useGroups();
  const { givePoints } = useLedgers();

  const [open, setOpen] = useState(false);
  const [pointsReason, setPointsReason] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isOwner = activeGroup?.role == "owner";

  // TODO: move all the modal code to a separate file and just do <GivePointsModal> here so its not so messy.

  async function onCreatePress() {
    const parsedPoints = Number(amount);
    if (!pointsReason.trim() || !parsedPoints) {
      setError("fill in a reason and numerical amount");
      return;
    }
    try {
      await givePoints(petId, parsedPoints, pointsReason.trim());
      setAmount("");
      setPointsReason("");
      setError(null);
      setOpen(false);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("giving points failed");
        throw e;
      }
    }
  }

  return (
    <>
      <View style={styles.pointsTotalContainer}>
        <View>
          <Text style={styles.tits}>{title}</Text>
          <Text style={styles.pointTotal}>{points} points</Text>
        </View>
        {isOwner &&
          <Pressable style={styles.pointsTotalModifyButton} onPress={() => setOpen(true)}>
            <Text style={styles.pointsTotalModifyButtonText}>±</Text>
          </Pressable>
        }
      </View>

      {
        isOwner &&
        <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
          <Pressable style={styles.modalBackdrop} onPress={() => setOpen(false)}>
            <Pressable style={{ ...styles.sheet, ...styles.modal }}>
              <Text style={styles.sheetText}>Give yer pet points :3</Text>
              <TextInput style={styles.input2} placeholder="why" value={pointsReason} onChangeText={setPointsReason} />
              <TextInput style={styles.input2} placeholder="amount" keyboardType="numeric" value={amount} onChangeText={setAmount} />
              {error && <Text style={styles.subh}>{error}</Text>}
              <Pressable style={styles.sheetRow} onPress={onCreatePress}>
                <Text style={styles.sheetText}>Give points :3</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>
      }
    </>
  );
}