import { Dispatch, SetStateAction } from "react";
import { Modal, Pressable, View, Text, TextInput } from "react-native";
import { useTheme } from "../../../src/theme";
import { useGroups } from "../../../src/groups";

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
    <Modal visible={editOpen} transparent animationType="fade" onRequestClose={closeModal}>
      <Pressable style={styles.modalBackdrop} onPress={closeModal}>
        <Pressable style={styles.modal}>
          <View style={styles.sheet}>
            <Text style={styles.tits}>🖉 edit group</Text>
            <View style={styles.section}>
              <Text style={styles.label}>group name</Text>
              <TextInput style={styles.input} placeholder="enter group name" value={editName} onChangeText={setEditName} />
            </View>

            <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" onPress={async () => { await doUpdateGroup(); closeModal(); }}>
              <Text style={styles.buttonText}>
                ok!
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal >
  )
}