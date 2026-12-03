
import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
  TextInput,
} from "react-native";

import createLoginStyles from "../../../styles/style";
import { themes } from "../../../styles/themes";
import { useTheme } from "../../../src/theme";
import ShopItem from "./shop-item";

import { ShopItemPropsWithoutButton } from "./shop-item";

export default function OwnerShopItem({
  id,
  title,
  description,
  price,
  offeredByName,
}: ShopItemPropsWithoutButton) {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const [open, setOpen] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedDescription, setEditedDescription] = useState(description);
  const [editedPrice, setEditedPrice] = useState(String(price));
  
  // i gotchu twin (i think)
  function ShopItemButton() {
    return (
      <Pressable onPress={() => setOpen(true)} style={({ pressed }) => [ styles.button, pressed && styles.buttonPressed, ]} accessibilityRole="button">
        <Text style={styles.buttonText}>
          edit reward
        </Text>
      </Pressable>
    );
  }

  function closeModal() {
    setOpen(false);
  }

  function saveChanges() {
    // connect to api im not smart enough for this
    closeModal();
  }

  return (
    <>
      <ShopItem id={id} title={title} description={description} price={price} offeredByName={offeredByName} actionButtonComponent={<ShopItemButton />} />

      <Modal visible={open} transparent animationType="fade" onRequestClose={closeModal} >
        <Pressable style={styles.backdrop} onPress={closeModal} >
          <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()} >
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
