import { Modal, Pressable, Text, TextInput } from "react-native";
import { useTheme } from "../../../src/theme";
import { useState } from "react";
import { useRewards } from "../../../src/rewards";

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
    <Modal visible={open} transparent animationType="fade" onRequestClose={closeModal} >
      <Pressable style={styles.modalBackdrop} onPress={closeModal} >
        <Pressable style={{ ...styles.sheet, ...styles.modal }} >
          <Text style={styles.sheetText}>
            edit reward
          </Text>

          <TextInput style={styles.input2} value={editedTitle} onChangeText={setEditedTitle} placeholder="reward name" />

          <TextInput style={styles.input2} value={editedDescription} onChangeText={setEditedDescription} placeholder="reward description" multiline />

          <TextInput style={styles.input2} value={editedPrice} onChangeText={setEditedPrice} placeholder="big bucks" keyboardType="numeric" />

          <Pressable style={styles.sheetRow} onPress={saveReward} >
            <Text style={styles.sheetText}>
              save
            </Text>
          </Pressable>
          <Pressable style={styles.HORRIFICDANGER} onPress={doDeleteReward} >
            <Text style={styles.sheetText}>
              delete reward
            </Text>
          </Pressable>

          <Pressable style={styles.sheetLastRow} onPress={closeModal} >
            <Text style={styles.sheetText}>
              cancel
            </Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
};