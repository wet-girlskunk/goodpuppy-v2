import { useState, useRef } from "react";
import { Animated, Pressable, Text, View } from "react-native";

import { useTheme } from "../../../../src/theme";
import { useGroups } from "../../../../src/groups";
import { useRewards } from "../../../../src/rewards";
import { useToasts } from "../../../../src/toasts";

import { shakeAnimation } from "../toast";

export type DashboardShopItemProps = {
  rewardId: string;
  title: string;
  description?: string;
  price: string;
}

export default function DashboardShopItem({ rewardId, title, description, price }: DashboardShopItemProps) {
  const { styles, theme } = useTheme();
  const { toast } = useToasts();
  const animatedValue = useRef(new Animated.Value(0)).current;

  const { activeMembership } = useGroups();
  const { redeemReward } = useRewards();

  const [error, setError] = useState<string | null>(null);
  const isPet = activeMembership?.role == "pet";

  async function redeemShopItem() {
    if (isPet) {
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
  }

  return (
    <Animated.View style={[styles.dashboardShopItem, { transform: [{ translateX: animatedValue }] }]}>
      <View style={{ width: "100%" }}>
        <Text style={styles.shopItemTitle}>
          {title}
        </Text>

        <Text style={styles.shopItemDescription}>
          {description}
        </Text>
      </View>

      <View style={{ width: "100%", alignItems: "center", marginTop: "auto" }}>
        <Pressable disabled={!isPet} style={({ pressed }) => [styles.pointsTotalModifyButton, { backgroundColor: theme.p5 }, pressed && styles.buttonPressed]} onPress={redeemShopItem}>
          <Text style={styles.what}>{price}</Text>
        </Pressable>

        {error && <Text style={styles.subh}>{error}</Text>}
      </View>
    </Animated.View >
  );
};