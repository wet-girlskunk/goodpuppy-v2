import { Dispatch, SetStateAction } from "react";
import { Modal, Pressable, View, Text, TextInput } from "react-native";
import { useTheme } from "../../../src/theme";
import { useGroups } from "../../../src/groups";

type Props = {
  activeGroupId: string | null;
  editOpen: boolean;
  setEditOpen: Dispatch<SetStateAction<boolean>>;
  editName: string;
  setEditName: Dispatch<SetStateAction<string>>;
}

export default function EditGroupModal({ activeGroupId, editOpen, setEditOpen, editName, setEditName }: Props) {
  const { styles } = useTheme();
  const { updateGroup } = useGroups();

  async function doUpdateGroup() {
    await updateGroup(activeGroupId!, editName!)
  }

  return (
    <Modal visible={editOpen} transparent animationType="fade" onRequestClose={() => setEditOpen(false)}>
      <Pressable style={styles.backdrop} onPress={() => setEditOpen(false)}>
        <Pressable onPress={(event) => event.stopPropagation()}>
          <View style={styles.sheet}>
            <Text style={styles.h2}>edit group</Text>
            <View style={styles.section}>
              <Text style={styles.label}>group name</Text>
              <TextInput style={styles.input} placeholder="enter group name" value={editName} onChangeText={setEditName} />
            </View>

            <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} accessibilityRole="button" onPress={async () => { await doUpdateGroup(); setEditOpen(false); }}>
              <Text style={styles.buttonText}>
                ok!
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  )
}