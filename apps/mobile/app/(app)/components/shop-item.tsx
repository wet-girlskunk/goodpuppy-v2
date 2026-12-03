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

  const tmpStyles = {
    shopItemContainer: {
      borderBottomWidth: 1,
      borderBottomColor: theme.t,
      padding: 12,
    },
    shopItemTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },
    shopItemDescription: {
      fontSize: 12,
      color: theme.t,
      fontFamily: "ComicRelief_400Regular",
    },
    shopItemPrice: {
      color: theme.pos,
    },
    shopItemOfferedByText: {

    }
  };

  return (
    <View style={tmpStyles.shopItemContainer}>
      <Text style={tmpStyles.shopItemTitle}>
        {title}
      </Text>

      <Text style={tmpStyles.shopItemDescription}>
        {description}
      </Text>

      <Text style={tmpStyles.shopItemPrice}>
        {price}
      </Text>

      <Text style={tmpStyles.shopItemOfferedByText}>
        {offeredByName}
      </Text>

      {actionButtonComponent}
    </View>
  );
}