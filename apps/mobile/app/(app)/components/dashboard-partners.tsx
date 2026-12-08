import { Text, View } from "react-native";

import { useGroups } from "../../../src/groups";
import { useTheme } from "../../../src/theme";
import { useCallback, useEffect, useState } from "react";
import { GroupMembership } from "@goodpuppy/shared";

export default function DashboardPartners() {
  const { activeGroupId, getGroupMembers, activeMembership } = useGroups();

  const { styles } = useTheme();

  const [groupMembers, setGroupMembers] = useState<any>(null); // eee im bad at typescript `any` ;_;

  const fetchGroupMembers = useCallback(async () => {
    const members = await getGroupMembers(activeGroupId);
    setGroupMembers(members);
  }, [activeGroupId]);

  useEffect(() => {
    fetchGroupMembers();
  }, [fetchGroupMembers])

  return (
    <View>
      {groupMembers && groupMembers.length > 0 ?
        groupMembers.map((groupMember: GroupMembership) => {
          if (groupMember.membershipId != activeMembership?.membershipId) {
            return (
              <Text
                key={groupMember.membershipId}
                style={styles.tits2}
              >
                {groupMember.name} -- {groupMember.role}
              </Text>
            )
          }
        }) :
        <Text style={styles.tits2}>You don't have any partners at the moment.</Text>
      }
    </View>
  );
}