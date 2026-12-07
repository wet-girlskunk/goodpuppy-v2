import { Pressable, Text, View } from "react-native";
import { useTheme } from "../../../src/theme";
import { useGroups } from "../../../src/groups";

export type DashboardShopItemProps = {
  title: string;
  description: string;
  price: string;
}

export default function DashboardShopItem({ title, description, price }: DashboardShopItemProps) {
  const { styles, theme } = useTheme();

  const { activeGroup } = useGroups();

  function redeemShopItem() {
    console.log("meow"); // todo: make this actually work.
  }

  return (
    <View style={styles.dashboardShopItem}>
      <View>
        <Text style={styles.shopItemTitle}>
          {title}
        </Text>

        <Text style={styles.shopItemDescription}>
          {description}
        </Text>
      </View>

      <Pressable disabled={activeGroup?.role == "owner"} style={{ ...styles.pointsTotalModifyButton, backgroundColor: theme.p5 }} onPress={redeemShopItem}>
        <Text style={styles.pointsTotalModifyButtonText}>{price}</Text>
      </Pressable>
    </View>
  );
};