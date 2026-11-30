import { Redirect } from "expo-router";
import { useSession } from "../src/session";

export default function Index() {
  const { status, hasGroup } = useSession();

  if (status === "signed_out") return <Redirect href="/welcome" />;
  if (!hasGroup) return <Redirect href="/no-group" />;
  return <Redirect href="/home" />;
}