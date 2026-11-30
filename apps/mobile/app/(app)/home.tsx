import { View, Text } from "react-native";
import { useSession } from "../../src/session";

// needs to be real api call
const role: "owner" | "pet" = "owner";

export default function Home() {
  return (
    <View>
      <Text>home (placeholder) — role: {role}</Text>
      {role === "owner" ? <Text>OwnerHome goes here</Text> : <Text>PetHome goes here</Text>}
    </View>
  );
}