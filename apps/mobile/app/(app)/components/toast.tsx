import { useEffect, useRef } from "react";
import { Pressable, Text, Animated } from "react-native";

import { ToastType } from "../../../src/toasts";
import { useTheme } from "../../../src/theme";

interface ToastProps {
  message: string;
  type?: ToastType;
  index: number;
  onClose: () => void;
}

const TOAST_DURATION = 2000; // in ms

export function shakeAnimation(animatedValue: Animated.Value) {
  Animated.sequence([
    Animated.timing(animatedValue, { toValue: -1, duration: 40, useNativeDriver: true }), // 1
    Animated.timing(animatedValue, { toValue: 2, duration: 40, useNativeDriver: true }),  // 2
    Animated.timing(animatedValue, { toValue: -4, duration: 40, useNativeDriver: true }), // 3
    Animated.timing(animatedValue, { toValue: 4, duration: 40, useNativeDriver: true }),  // 4
    Animated.timing(animatedValue, { toValue: -4, duration: 40, useNativeDriver: true }), // 5
    Animated.timing(animatedValue, { toValue: 4, duration: 40, useNativeDriver: true }),  // 6
    Animated.timing(animatedValue, { toValue: -4, duration: 40, useNativeDriver: true }), // 7
    Animated.timing(animatedValue, { toValue: 2, duration: 40, useNativeDriver: true }),  // 8
    Animated.timing(animatedValue, { toValue: -1, duration: 40, useNativeDriver: true }), // 9
    Animated.timing(animatedValue, { toValue: 0, duration: 40, useNativeDriver: true }),  // 0
  ]).start();
}

export default function Toast({ message, index, onClose, type = "info" }: ToastProps) {
  const { styles } = useTheme();

  const animatedValue = useRef(new Animated.Value(0)).current;

  // disappear after TOAST_DURATION
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, TOAST_DURATION);
    return () => clearTimeout(timer);
  }, []);

  // play animations
  useEffect(() => {
    if (type == "error") shakeAnimation(animatedValue);
  }, [type])

  return (
    <Animated.View style={{
      transform: [{
        translateX: animatedValue,
      }]
    }}>
      <Pressable style={styles.toast} onPress={onClose}>
        <Text style={styles.toastText}>{message}</Text>
      </Pressable>
    </Animated.View>
  )
}