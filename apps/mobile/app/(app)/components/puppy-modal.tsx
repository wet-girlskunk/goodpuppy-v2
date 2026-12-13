import { ReactNode } from "react";
import { Text, Pressable, Modal } from "react-native";

import { useTheme } from "../../../src/theme";

type Props = {
  open: boolean,
  closeModal: () => void;
  title?: ReactNode | ReactNode[];
  children: ReactNode | ReactNode[]
}

const TITLE_TYPES_TO_STYLE = ["string", "number", "bigint", "boolean"];

// Reusable modal with optional title
export default function PuppyModal({ open, closeModal, title, children }: Props) {
  const { styles } = useTheme();

  function TitleComponent(title: ReactNode | ReactNode[]) {
    if (TITLE_TYPES_TO_STYLE.includes(typeof (title))) {
      return (
        <Text style={styles.tits}>
          {title}
        </Text>
      );
    } else {
      return title;
    }
  }

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={closeModal}>
      <Pressable style={styles.modalBackdrop} onPressIn={closeModal} >
        <Pressable style={{ ...styles.sheet, ...styles.modal }}>
          {title && TitleComponent(title)}
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}