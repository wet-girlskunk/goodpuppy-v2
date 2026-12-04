import { ScrollView, Text, View } from "react-native";
import { useGroups } from "../../../src/groups";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from "../../../src/theme";
import { loadToken } from "../../../src/session";
import { ShopItemPropsWithoutButton } from './shop-item';
import PetShopItem from "./pet-shop-item";

const API_URL = "http://172.27.17.147:3000" // eventually pull from a file

export default function PetShop() {
  const { activeGroupId } = useGroups();
  const { styles } = useTheme();

  // TODO: extract this into a useShop() or something
  async function fetchShop() {
    const requestOptions = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await loadToken()}`,
      }
    };

    const url = `${API_URL}/api/rewards?group=${activeGroupId}`;
    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      throw new Error(`Network response was not ok. Response: ${response.status}`);
    }

    return response.json();
  };

  const { isPending, isError, data, error } = useQuery({
    queryKey: [`pet-shop-${activeGroupId}`],
    queryFn: fetchShop,
  })

  if (isPending) {
    return <Text>Loading shop...</Text>
  }

  if (isError) {
    return (
      <View>
        <Text style={styles.subh}>Something went wrong loading the shop.</Text>
        <Text style={styles.subh}>Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      {data.rewards.length > 0 ?
        data.rewards.map((reward: ShopItemPropsWithoutButton) => (
          <PetShopItem id={reward.id} title={reward.title} description={reward.description} price={reward.price} offeredByName={reward.offeredByName} />
        )) :
        <Text style={styles.subh}>You don't have any rewards to buy yet.</Text>
      }
    </ScrollView>
  );
};
