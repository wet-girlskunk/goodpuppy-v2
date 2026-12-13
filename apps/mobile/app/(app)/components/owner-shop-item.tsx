
import { useState } from "react";
import { Text, Pressable, View } from "react-native";

import { PencilIcon } from "@primer/octicons-react";
import { useTheme } from "../../../src/theme";

import ShopItem from "./shop-item";
import { ShopItemPropsWithoutButton } from "./shop-item";
import EditRewardModal from "./edit-reward-modal";

export default function OwnerShopItem({
  rewardId,
  title,
  description,
  price,
  offeredByName,
}: ShopItemPropsWithoutButton) {
  const { styles } = useTheme();
  const [open, setOpen] = useState(false);

  // i gotchu twin (i think)
  function ShopItemButton() {
    return (
      <Pressable onPress={() => setOpen(true)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button">
        <Text style={styles.buttonText}>
          <PencilIcon verticalAlign="middle" size={styles.buttonText.fontSize} />
        </Text>
      </Pressable>
    );
  }

  function closeModal() {
    setOpen(false);
  }

  return (
    <View style={styles.shopItemContainerContainer}>
      <ShopItem rewardId={rewardId} title={title} description={description} price={price} offeredByName={offeredByName} actionButtonComponent={<ShopItemButton />} />

      <EditRewardModal rewardId={rewardId} title={title} description={description} price={price} open={open} closeModal={closeModal} />
    </View>
  );
}
