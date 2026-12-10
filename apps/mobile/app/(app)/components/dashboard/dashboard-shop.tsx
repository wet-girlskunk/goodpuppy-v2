import { Text, View } from "react-native";
import { useRewards } from "../../../../src/rewards";
import { useTheme } from "../../../../src/theme";
import { ShopItemProps } from "../shop-item";
import DashboardShopItem from "./dashboard-shop-item";

export default function DashboardShop() {
  const MAX_SHOP_ITEMS = 6;

  const { styles } = useTheme();

  const { rewards, loading } = useRewards();

  if (loading && rewards === null) return <Text style={styles.subh}>loading shop...</Text>;
  if (!rewards) {
    return (
      <View>
        <Text style={styles.subh}>something went wrong loading the shop!</Text>
      </View>
    );
  }

  const rewardsToShow = rewards.slice(0, MAX_SHOP_ITEMS);

  return (
    <View style={{ width: "100%" }}>
      <View style={styles.dashboardShopItemContainer}>
        {rewardsToShow.length > 0 ?
          rewardsToShow.map((reward: ShopItemProps) =>
            <DashboardShopItem
              key={reward.rewardId}
              rewardId={reward.rewardId}
              title={reward.title}
              description={reward.description}
              price={reward.price}
            />
          ) :
          <Text style={styles.subh}>you dont have any rewards to buy yet!</Text>
        }
      </View>
    </View>
  )
}