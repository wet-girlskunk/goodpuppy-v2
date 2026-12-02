import { Redirect } from "expo-router";
import { useSession } from "../src/session";
import Loading from "./loading";

export default function Index() {
  const { status } = useSession();

  if (status==="loading") return <Loading/>;
  if (status==="signed_out") return <Redirect href="/(auth)/welcome"/>;
  return <Redirect href="/(app)"/>
}