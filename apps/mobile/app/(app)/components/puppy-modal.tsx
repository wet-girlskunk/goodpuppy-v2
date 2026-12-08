import { ReactNode } from "react";
import { View, Text, Pressable, Modal } from "react-native";

import { useTheme } from "../../../src/theme";

type Props = {
  open: boolean,
  closeModal: () => void;
  title?: string | ReactNode | ReactNode[];
  children: ReactNode | ReactNode[]
}

// Reusable modal with optional title
export default function PuppyModal({ open, closeModal, title, children }: Props) {
  const { styles } = useTheme();

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={closeModal}>
      <Pressable style={styles.modalBackdrop} onPress={closeModal}>
        <Pressable style={{ ...styles.sheet, ...styles.modal }}>
          {title &&
            <Text style={styles.tits}>
              {title}
            </Text>
          }
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}