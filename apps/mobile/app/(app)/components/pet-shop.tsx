import { ScrollView, Text, View } from "react-native";
import { useGroups } from "../../../src/groups";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from "../../../src/theme";
import { loadToken } from "../../../src/session";
import { ShopItemPropsWithoutButton } from './shop-item';
import PetShopItem from "./pet-shop-item";
import { useRewards } from "../../../src/rewards";

const API_URL = "http://172.27.17.147:3000" // eventually pull from a file

export default function PetShop() {
  const { activeGroupId } = useGroups();
  const { styles } = useTheme();
  const { rewards, loading, redeemReward } = useRewards();

  if (loading && rewards === null) return <Text style={styles.subh}>loading shop...</Text>;
  if (!rewards) {
    return (
      <View>
        <Text style={styles.subh}>something went wrong loading the shop!</Text>
      </View>
    );
  }

  return (
    <View>
      {rewards.length > 0 ?
        rewards.map((reward: ShopItemPropsWithoutButton) => (
          <PetShopItem key={reward.rewardId} rewardId={reward.rewardId} title={reward.title} description={reward.description} price={reward.price} offeredByName={reward.offeredByName} />
        )) :
        <Text style={styles.subh}>you don't have any rewards to buy yet!</Text>
      }
    </View>
  );
};
