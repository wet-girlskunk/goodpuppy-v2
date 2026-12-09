import { Dispatch, SetStateAction } from "react";
import { Pressable, View, Text, TextInput } from "react-native";
import { PencilIcon } from "@primer/octicons-react";
import { useTheme } from "../../../src/theme";
import { useGroups } from "../../../src/groups";

import PuppyModal from "./puppy-modal";

type Props = {
  activeGroupId: string | null;
  editOpen: boolean;
  closeModal: () => void;
  editName: string;
  setEditName: Dispatch<SetStateAction<string>>;
}

export default function EditGroupModal({ activeGroupId, editOpen, closeModal, editName, setEditName }: Props) {
  const { styles } = useTheme();
  const { updateGroup } = useGroups();

  async function doUpdateGroup() {
    await updateGroup(activeGroupId!, editName!)
  }

  return (
    
    
    <PuppyModal
      open={editOpen}
      closeModal={closeModal}
      title={[<PencilIcon key="pencil-icon" size={20} verticalAlign="middle" />, " edit group"]} >
      <View style={styles.section}>
        <Text style={styles.label}>group name</Text>
        <TextInput style={styles.input} placeholder="enter group name" value={editName} onChangeText={setEditName} />
      </View>

      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" onPress={async () => { await doUpdateGroup(); closeModal(); }}>
        <Text style={styles.buttonText}>
          ok!
        </Text>
      </Pressable>
    </PuppyModal>

  )
}