import {
  View,
  Text,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../src/theme";

import PetShop from "./components/pet-shop";
import OwnerShop from "./components/owner-shop";
import { useGroups } from "../../src/groups";

export default function ShopPage() {
  const { theme, styles } = useTheme();

  const { activeGroup } = useGroups();

  const isPet = activeGroup?.role == "pet"

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.signupContainer} contentContainerStyle={{ alignItems: "center", paddingVertical: 20, paddingBottom: 100, justifyContent: "center" }}>
        <Text style={styles.title}>shop</Text>
        <View style={styles.container}>
          {!!activeGroup ?
            (isPet ? <PetShop /> : <OwnerShop />) :
            <Text style={styles.subh}>Select a dynamic in the Home page to access its shop :3</Text>}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}