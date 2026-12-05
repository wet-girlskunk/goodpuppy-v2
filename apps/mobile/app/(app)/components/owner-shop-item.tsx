
import { useState } from "react";
import {
  Text,
  Pressable,
  Modal,
  TextInput,
} from "react-native";

import { useTheme } from "../../../src/theme";
import ShopItem from "./shop-item";
import { useRewards } from "../../../src/rewards";
import { ShopItemPropsWithoutButton } from "./shop-item";

export default function OwnerShopItem({
  rewardId,
  title,
  description,
  price,
  offeredByName,
}: ShopItemPropsWithoutButton) {
  const { styles } = useTheme();
  const [open, setOpen] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedDescription, setEditedDescription] = useState(description);
  const [editedPrice, setEditedPrice] = useState(String(price));
  const {updateReward, deleteReward} = useRewards();

  // i gotchu twin (i think)
  function ShopItemButton() {
    return (
      <Pressable onPress={() => setOpen(true)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button">
        <Text style={styles.buttonText}>
          edit reward
        </Text>
      </Pressable>
    );
  }

  function closeModal() {
    setOpen(false);
  }
  async function doDeleteReward() {
    await deleteReward(rewardId);
    setOpen(false);
  }

  function saveChanges() {
    // connect to api im not smart enough for this
    updateReward(rewardId, editedTitle, editedDescription, parseInt(editedPrice));
    closeModal();
  }

  return (
    <>
      <ShopItem rewardId={rewardId} title={title} description={description} price={price} offeredByName={offeredByName} actionButtonComponent={<ShopItemButton />} />

      <Modal visible={open} transparent animationType="fade" onRequestClose={closeModal} >
        <Pressable style={styles.modalBackdrop} onPress={closeModal} >
          <Pressable style={{ ...styles.sheet, ...styles.modal }} >
            <Text style={styles.sheetText}>
              edit reward
            </Text>

            <TextInput style={styles.input2} value={editedTitle} onChangeText={setEditedTitle} placeholder="reward name" />

            <TextInput style={styles.input2} value={editedDescription} onChangeText={setEditedDescription} placeholder="reward description" multiline />

            <TextInput style={styles.input2} value={editedPrice} onChangeText={setEditedPrice} placeholder="big bucks" keyboardType="numeric" />

            <Pressable style={styles.sheetRow} onPress={saveChanges} >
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
    </>
  );
}
