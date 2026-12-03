import { Pressable, ScrollView, Text, View, Modal, TextInput } from "react-native";
import { useState } from "react";
import { useGroups } from "../../../src/groups";
import { useQuery } from "@tanstack/react-query";

import { loadToken } from "../../../src/session";
import { ShopItemPropsWithoutButton } from './shop-item';
import OwnerShopItem from "./owner-shop-item";
import { useTheme } from "../../../src/theme";
import { themes } from "../../../styles/themes";
import createLoginStyles from "../../../styles/style";

const API_URL = "http://172.27.17.147:3000" // eventually pull from a file

export default function OwnerShop() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);
  const [open, setOpen] = useState(false);

  const { activeGroupId } = useGroups();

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
    queryKey: [`owner-shop-${activeGroupId}`],
    queryFn: fetchShop,
  })

  if (isPending) {
    return <Text style={styles.title}>loading shop...</Text>
  }

  if (isError) {
    return (
      <View>
        <Text style={styles.title}>something went wrong loading the shop.</Text>
        <Text style={styles.subh}>error: {error.message}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={() => setOpen(true)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" >
        <Text style={styles.buttonText}>
          new reward
        </Text>
      </Pressable>
      <ScrollView>
        {data.rewards.length > 0 ?
          data.rewards.map((reward: ShopItemPropsWithoutButton) => (
            <OwnerShopItem key={reward.id} id={reward.id} title={reward.title} description={reward.description} price={reward.price} offeredByName={reward.offeredByName} />
          )) :
          <Text style={styles.subh}>you don't have any rewards to sell yet!!!!</Text>}
      </ScrollView>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
            <Text style={styles.sheetText}>create reward</Text>
            <TextInput style={styles.input2} placeholder="reward name" />
            <TextInput style={styles.input2} placeholder="description" multiline />
            <TextInput style={styles.input2} placeholder="price" keyboardType="numeric" />
            <Pressable style={styles.sheetRow} onPress={() => setOpen(false)}>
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

