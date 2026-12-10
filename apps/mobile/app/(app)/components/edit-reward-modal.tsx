import { Pressable, Text, TextInput } from "react-native";
import { useTheme } from "../../../src/theme";
import { useState } from "react";
import { useRewards } from "../../../src/rewards";

import PuppyModal from "./puppy-modal";

type Props = {
  rewardId: string;
  open: boolean;
  closeModal: () => void;
  title: string;
  description: string;
  price: string;
}

export default function EditRewardModal({ rewardId, title, description, price, open, closeModal }: Props) {
  const { styles } = useTheme();
  const { updateReward, deleteReward } = useRewards();

  const [editedTitle, setEditedTitle] = useState(title);
  const [editedDescription, setEditedDescription] = useState(description);
  const [editedPrice, setEditedPrice] = useState(String(price));

  function saveReward() {
    // connect to api im not smart enough for this
    updateReward(rewardId, editedTitle, editedDescription, parseInt(editedPrice));
    closeModal();
  }

  async function doDeleteReward() {
    await deleteReward(rewardId);
    closeModal();
  }

  return (
    <PuppyModal open={open} closeModal={closeModal} title={"edit reward"}>
      <TextInput style={styles.input} value={editedTitle} onChangeText={setEditedTitle} placeholder="reward name" />
      <TextInput style={styles.input} value={editedDescription} onChangeText={setEditedDescription} placeholder="reward description"/>
      <TextInput style={styles.input} value={editedPrice} onChangeText={setEditedPrice} placeholder="big bucks" keyboardType="numeric" />

      <Pressable style={styles.button} onPress={saveReward} >
        <Text style={styles.sheetText}>
          save
        </Text>
      </Pressable>
      <Pressable style={({ pressed }) => [ styles.button, styles.HORRIFICDANGER, pressed && styles.buttonPressed, ]} onPress={doDeleteReward} >
        <Text style={styles.sheetText}>
          delete reward
        </Text>
      </Pressable>
    </PuppyModal>
  );
};