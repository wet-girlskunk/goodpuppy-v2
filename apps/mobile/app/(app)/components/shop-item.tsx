import {
  View,
  Text,
  Pressable,
} from "react-native";

import createLoginStyles from "../../../styles/style";
import { themes } from "../../../styles/themes";
import { useTheme } from "../../../src/theme";
import { JSX } from "react/jsx-runtime";

// yes this is totally how you should do props if you want exactly the same props except one uhhuh.... im bad at typescript
export type ShopItemPropsWithoutButton = {
  id: string;
  title: string;
  description: string;
  price: string;
  offeredByName: string;
};

export type ShopItemProps = {
  id: string;
  title: string;
  description: string;
  price: string;
  offeredByName: string;
  actionButtonComponent?: JSX.Element;
};

export default function ShopItem({
  id, title, description, price, offeredByName, actionButtonComponent
}: ShopItemProps) {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);


  return (
    <View style={styles.shopItemContainer}>
      <Text style={styles.shopItemTitle}>
        {title}
      </Text>

      <Text style={styles.shopItemDescription}>
        {description}
      </Text>

      <Text style={styles.shopItemPrice}>
        {price}
      </Text>

      <Text style={styles.shopItemOfferedByText}>
        {offeredByName}
      </Text>

      {actionButtonComponent}
    </View>
  );
}