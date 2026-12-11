import {
  View,
  Text,
  Pressable,
} from "react-native";
import { useState } from "react";
import { useTheme } from "../../../src/theme";
import { JSX } from "react/jsx-runtime";

// yes this is totally how you should do props if you want exactly the same props except one uhhuh.... im bad at typescript
export type ShopItemPropsWithoutButton = {
  rewardId: string;
  title: string;
  description: string;
  price: string;
  offeredByName: string;
};

export type ShopItemProps = {
  rewardId: string;
  title: string;
  description: string;
  price: string;
  offeredByName: string;
  actionButtonComponent?: JSX.Element;
};

const truncate = (st:string, max:number) => st.length>max ? st.slice(0,max) +'...':st;

export default function ShopItem({
  rewardId, title, description, price, offeredByName, actionButtonComponent
}: ShopItemProps) {
  const { styles } = useTheme();
  const [multiline, setMultiline] = useState<undefined|number>(undefined);

  function toggleMultiline(){
    setMultiline(multiline===undefined?5:undefined);
  }

  return (
    <View style={styles.shopItemContainer}>
      <View style={styles.shopItemLabels}>
        <Text style={styles.shopItemTitle}>
          {title}
        </Text>
        <Pressable onPress={toggleMultiline}>
        <Text style={styles.shopItemDescription} numberOfLines={multiline}>
          {!multiline&&truncate(description,28)}
          {multiline&&description}
        </Text>
        </Pressable>

        <Text style={styles.shopItemPrice}>
          {price}
        </Text>
      </View>

      <Text style={styles.shopItemOfferedByText}>
        added by {offeredByName}
      </Text>

      {actionButtonComponent}
    </View>
  );
}