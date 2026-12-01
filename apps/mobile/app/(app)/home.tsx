
import { View, Text } from "react-native";
import { useSession } from "../../src/session";
import { themes } from "../../styles/themes";
import createLoginStyles from "../../styles/style";

// needs to be real api call
const role: "owner" | "pet" = "owner";

const OwnerHome = () => (
  <View>
    <Text>section 1</Text>
    <Text>section 2</Text>
    <Text>section 3</Text>
    <Text>section 4</Text>
  </View>
);

const PetHome = () => (
  <View>
    <Text>section 1</Text>
    <Text>section 2</Text>
    <Text>section 3</Text>
  </View>
);

export default function Home() {
  const theme = themes.blue;
  const styles = createLoginStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {role}
      </Text>

      {role === "owner" ? (
    <View style={styles.container}>
      <Text style={styles.title}>owner stuff</Text>
      <Text style={styles.subh}>fuck</Text>

      <OwnerHome />
    </View>
  ) : (
    <View style={styles.container}>
      <Text style={styles.title}>pet stuff</Text>
      <Text style={styles.subh}>shit</Text>

      <PetHome />
    </View>
  )}
    </View>
  );
}
