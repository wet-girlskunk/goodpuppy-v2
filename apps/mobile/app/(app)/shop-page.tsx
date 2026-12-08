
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
  const { styles } = useTheme();
  const { activeMembership } = useGroups();

  const isPet = activeMembership?.role == "pet";

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={{ flex: 1, paddingTop: 20, paddingBottom: 60, }} contentContainerStyle={{ flexGrow: 1, alignItems: "center", }} showsVerticalScrollIndicator={false} >
        <View
          style={styles.content2}>
          <Text style={styles.tits}>
            shop
          </Text>

          {!!activeMembership ? (
            isPet ? <PetShop /> : <OwnerShop />
          ) : (
            <Text style={styles.subh}>
              Select a dynamic in the Home page to access its shop :3
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
