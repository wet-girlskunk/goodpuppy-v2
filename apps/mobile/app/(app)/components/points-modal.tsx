import { useState } from "react";
import { TextInput, Text, Pressable } from "react-native";

import { useTheme } from "../../../src/theme";
import { useLedgers } from "../../../src/ledgers";

import PuppyModal from "./puppy-modal";

type Props = {
  petId: string;
  open: boolean;
  closeModal: () => void;
}

export default function PointsModal({ petId, open, closeModal }: Props) {
  const { styles } = useTheme();
  const { givePoints } = useLedgers();

  const [pointsReason, setPointsReason] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);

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
      closeModal();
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
    <PuppyModal open={open} closeModal={closeModal} title={"give yr pet points"}>
      <TextInput style={styles.input} placeholder="why" value={pointsReason} onChangeText={setPointsReason} />
      <TextInput style={styles.input} placeholder="amount" keyboardType="numeric" value={amount} onChangeText={setAmount} />
      {error && <Text style={styles.subh}>{error}</Text>}
      <Pressable style={styles.button} onPress={onCreatePress}>
        <Text style={styles.sheetText}>give points</Text>
      </Pressable>
    </PuppyModal>
  )
}