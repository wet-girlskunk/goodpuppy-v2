import { Text, View, Image, ImageSourcePropType } from "react-native";

import { useGroups } from "../../../../src/groups";
import { useTheme } from "../../../../src/theme";
import { useCallback, useEffect, useState } from "react";
import { GroupMembership } from "@goodpuppy/shared";
import { Icon } from "expo-router";

export default function DashboardPartners() {
  const { activeGroupId, getGroupMembers, activeMembership } = useGroups();

  const { styles } = useTheme();

  const [groupMembers, setGroupMembers] = useState<any>(null); // eee im bad at typescript `any` ;_;

  const ROLE_ICONS: Record<string, ImageSourcePropType> = {
    puppy: require('../../../../assets/images/petIcons/puppy.png'),
    kitty: require('../../../../assets/images/petIcons/kitty.png'),
    bunny: require('../../../../assets/images/petIcons/bunny.png'),
    owner: require('../../../../assets/images/petIcons/owner.png')
  }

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
              <View key={groupMember.membershipId} style={[styles.contain4]}>
                <Image source={ROLE_ICONS[groupMember.petLabel] ?? ROLE_ICONS["puppy"]} style={styles.petIcon}></Image>
                <Text style={styles.tits2}>
                  {groupMember.name} -- {groupMember.role}
                </Text>
              </View>
            )
          }
        }) :
        <Text style={styles.tits2}>you don't have any partners at the moment!</Text>
      }
    </View>
  );
}