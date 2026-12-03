import {
  View,
  Text,
  Pressable,
} from "react-native";

import { useTheme } from "../../../src/theme";
import ShopItem from "./shop-item";

import { ShopItemPropsWithoutButton } from "./shop-item";

export default function OwnerShopItem({
  id, title, description, price, offeredByName
}: ShopItemPropsWithoutButton) {
  const { styles } = useTheme();

  function ShopItemButton() {
    // TODO: Put some extra logic in here that sends redeem request to the backend when the button is pushed and all that :3

    return (
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" >
        <Text style={styles.buttonText}>
          Redeem
        </Text>
      </Pressable>
    )
  }

  return (
    <ShopItem id={id} title={title} description={description} price={price} offeredByName={offeredByName} actionButtonComponent={<ShopItemButton />} />
  );
}