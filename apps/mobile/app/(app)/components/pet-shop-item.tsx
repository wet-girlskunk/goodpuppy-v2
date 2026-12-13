import { useState, useRef } from "react";
import { Text, Pressable, Animated, View } from "react-native";

import { useTheme } from "../../../src/theme";
import { useToasts } from "../../../src/toasts";
import { useRewards } from "../../../src/rewards";

import ShopItem from "./shop-item";
import { ShopItemPropsWithoutButton } from "./shop-item";
import { shakeAnimation } from "./toast";

export default function PetShopItem({
  rewardId, title, description, price, offeredByName
}: ShopItemPropsWithoutButton) {
  const { styles } = useTheme();
  const { toast } = useToasts();

  const animatedValue = useRef(new Animated.Value(0)).current;

  const { redeemReward } = useRewards();
  const [error, setError] = useState<string | null>(null);

  async function onRedeemPress() {
    try {
      await redeemReward(rewardId);
      toast("you redeemed the thing :3", "success");
    } catch (e) {
      if (e instanceof Error) {
        if (e.message === "insufficient_points") {
          toast("you don't have enough points to buy that!", "error");
          shakeAnimation(animatedValue);
        } else {
          setError(e.message);
        }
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
    <View style={styles.shopItemContainerContainer}>
      <Animated.View style={[{ transform: [{ translateX: animatedValue }] }]}>
        <ShopItem rewardId={rewardId} title={title} description={description} price={price} offeredByName={offeredByName} actionButtonComponent={<ShopItemButton />} />
      </Animated.View>
    </View>
  );
}