import {
  View,
  Text,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";
import { useTheme } from "../../src/theme";

import PetShop from "./components/pet-shop";
import OwnerShop from "./components/owner-shop";
import { useGroups } from "../../src/groups";

export default function ShopPage() {
  const { themeName } = useTheme();
  const theme = themes[themeName];
  const styles = createLoginStyles(theme);

  const { activeGroup } = useGroups();

  const isPet = activeGroup?.role == "pet"

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.container}>
        <Text style={styles.title}>shop</Text>
        <View style={styles.container}>
          {!!activeGroup ?
            (isPet ? <PetShop /> : <OwnerShop />) :
            <Text style={styles.subh}>Select a dynamic in the Home page to access its shop :3</Text>}
        </View>
      </View>
    </SafeAreaView>
  )
}