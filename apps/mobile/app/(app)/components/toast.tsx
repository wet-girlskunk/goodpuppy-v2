import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";

import { ToastType } from "../../../src/toasts";
import { useTheme } from "../../../src/theme";

interface ToastProps {
  message: string;
  type?: ToastType;
  index: number;
  onClose: () => void;
}

const TOAST_DURATION = 60000; // in ms

export default function Toast({ message, index, onClose, type = "info" }: ToastProps) {
  const { styles } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, TOAST_DURATION);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Pressable style={styles.toast} onPress={onClose}>
      <Text>{message}</Text>
    </Pressable>
  )
}