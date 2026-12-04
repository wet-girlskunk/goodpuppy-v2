import { Pressable, ScrollView, Text, View, Modal, TextInput } from "react-native";
import { useState } from "react";
import { ShopItemPropsWithoutButton } from './shop-item';
import OwnerShopItem from "./owner-shop-item";
import { useTheme } from "../../../src/theme";
import { useRewards } from "../../../src/rewards";

const API_URL = "http://172.27.17.147:3000" // eventually pull from a file

export default function OwnerShop() {
  const { theme, styles } = useTheme();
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
      setError(e instanceof Error ? e.message : "create_reward_failed");
    }
  }

  if (loading) {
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
    <View style={styles.container}>
      <Pressable onPress={() => setOpen(true)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} accessibilityRole="button">
        <Text style={styles.buttonText}>new reward</Text>
      </Pressable>
      <ScrollView>
        {rewards.length > 0 ? (
          rewards.map((reward: ShopItemPropsWithoutButton) => (
            <OwnerShopItem key={reward.rewardId} rewardId={reward.rewardId} title={reward.title} description={reward.description} price={reward.price} offeredByName={reward.offeredByName} />
          ))
        ) : (
          <Text style={styles.subh}>you don't have any rewards to sell yet!!!!</Text>
        )}
      </ScrollView>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
            <Text style={styles.sheetText}>create reward</Text>
            <TextInput style={styles.input2} placeholder="reward name" value={title} onChangeText={setTitle} />
            <TextInput style={styles.input2} placeholder="description" multiline value={description} onChangeText={setDescription} />
            <TextInput style={styles.input2} placeholder="price" keyboardType="numeric" value={price} onChangeText={setPrice} />
            {error && <Text style={styles.subh}>{error}</Text>}
            <Pressable style={styles.sheetRow} onPress={onCreatePress}>
              <Text style={styles.sheetText}>create reward</Text>
            </Pressable>
            <Pressable style={styles.sheetLastRow} onPress={() => setOpen(false)}>
              <Text style={styles.sheetText}>cancel</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

