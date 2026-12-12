import {
  View,
  Text,
  Pressable,
} from "react-native";

import { useTheme } from "../../../src/theme";
import ShopItem from "./shop-item";
import { ShopItemPropsWithoutButton } from "./shop-item";
import { useRewards } from "../../../src/rewards";
import { useState } from "react";

export default function PetShopItem({
  rewardId, title, description, price, offeredByName
}: ShopItemPropsWithoutButton) {
  const { styles } = useTheme();
  const { redeemReward } = useRewards();
  const [error, setError] = useState<string | null>(null);

  async function onRedeemPress() {
    try {
      await redeemReward(rewardId);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("redeem_failed");
        throw e;
      }
    }
  }

  function ShopItemButton() {
    return (
      <>
        <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} accessibilityRole="button" onPress={onRedeemPress}>
          <Text style={styles.buttonText}>
            redeem
          </Text>
        </Pressable>
        {error && <Text style={styles.subh}>{error}</Text>}
      </>
    );
  }

  return (
    <ShopItem rewardId={rewardId} title={title} description={description} price={price} offeredByName={offeredByName} actionButtonComponent={<ShopItemButton />} />
  );
}