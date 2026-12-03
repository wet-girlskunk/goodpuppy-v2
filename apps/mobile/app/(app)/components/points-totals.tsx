import PointsTotal from "./points-total";

import { useGroups } from "../../../src/groups";

export default function PointsTotals() {
  const { activeGroup } = useGroups();

  const isPet = activeGroup?.role == "pet";

  // tmp mocked data
  const allYourPetsPoints = [
    {
      membershipId: "3cc9af7d-3a92-4a0a-8179-4706287769ea",
      name: "Pet 2",
      total: "2222"
    },
    {
      membershipId: "b7f3598c-f9cc-4f5a-a2c6-b4c014999cf2",
      name: "Pet 1",
      total: "1121"
    }
  ];

  return (
    (isPet ? <PointsTotal title="Your points" points={69} /> :
      allYourPetsPoints.map((pet) => <PointsTotal title={pet.name} points={Number.parseInt(pet.total)} />)
    )
  );
}