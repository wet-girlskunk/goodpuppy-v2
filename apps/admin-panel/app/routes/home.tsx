import type { Route } from "./+types/home";
import Signin from "../signin/signin";
import Users from "../users/users";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const signedIn = false;

  return signedIn ?
    <Users /> :
    <Signin />
}
