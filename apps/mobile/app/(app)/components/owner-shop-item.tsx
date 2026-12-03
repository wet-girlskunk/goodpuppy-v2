import {
  View,
  Text,
  Pressable,
} from "react-native";

import createLoginStyles from "../../../styles/style";
import { themes } from "../../../styles/themes";
import { useTheme } from "../../../src/theme";
import ShopItem from "./shop-item";

import { ShopItemPropsWithoutButton } from "./shop-item";

export default function OwnerShopItem({
  id, title, description, price, offeredByName
}: ShopItemPropsWithoutButton) {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  function ShopItemButton() {
    // TODO: put some extra logic in here that opens up a modal with a form to edit if the button is pressed and all that jazz

    return (
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" >
        <Text style={styles.buttonText}>
          Edit reward
        </Text>
      </Pressable>
    )
  }

  return (
    <ShopItem id={id} title={title} description={description} price={price} offeredByName={offeredByName} actionButtonComponent={<ShopItemButton />} />
  );
}