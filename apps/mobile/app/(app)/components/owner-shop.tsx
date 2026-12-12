import { Pressable, Text, View, TextInput } from "react-native";
import { useState } from "react";
import { useTheme } from "../../../src/theme";
import { useRewards } from "../../../src/rewards";

import { ShopItemPropsWithoutButton } from './shop-item';
import OwnerShopItem from "./owner-shop-item";
import PuppyModal from "./puppy-modal";

export default function OwnerShop() {
  const { styles } = useTheme();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { rewards, loading, createReward } = useRewards();

  async function onCreatePress() {
    const parsedPrice = Number(price);
    if (!title.trim() || !parsedPrice || parsedPrice <= 0) {
      setError("fill in a name and price");
      return;
    }
    try {
      await createReward(title.trim(), description.trim(), parsedPrice);
      setTitle("");
      setDescription("");
      setPrice("");
      setError(null);
      setOpen(false);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("create_reward_failed");
        throw e;
      }
    }
  }

  if (loading && rewards === null) {
    return <Text style={styles.title}>loading shop...</Text>;
  }

  if (!rewards) {
    return (
      <View>
        <Text style={styles.title}>something went wrong loading the shop.</Text>
      </View>
    );
  }

  return (
    <View style={styles.signupContainerFuck}>
      <Pressable onPress={() => setOpen(true)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} accessibilityRole="button">
        <Text style={styles.buttonText}>new reward</Text>
      </Pressable>
      <View>
        {rewards.length > 0 ? (
          rewards.map((reward: ShopItemPropsWithoutButton) => (
            <OwnerShopItem key={reward.rewardId} rewardId={reward.rewardId} title={reward.title} description={reward.description} price={reward.price} offeredByName={reward.offeredByName} />
          ))
        ) : (
          <Text style={styles.subh}>you don't have any rewards to sell yet!!!!</Text>
        )}
      </View>

      <PuppyModal open={open} closeModal={() => setOpen(false)} title={"create reward"}>
        <TextInput style={styles.input} placeholder="reward name" value={title} onChangeText={setTitle} />
        <TextInput style={styles.input} placeholder="description" value={description} onChangeText={setDescription} />
        <TextInput style={styles.input} placeholder="price" keyboardType="numeric" value={price} onChangeText={setPrice} />
        {error && <Text style={styles.subh}>{error}</Text>}
        <Pressable style={styles.button} onPress={onCreatePress}>
          <Text style={styles.sheetText}>create reward</Text>
        </Pressable>
      </PuppyModal>
    </View>
  );
};

