import { createContext, useCallback, useContext, useState } from "react";
import { View } from "react-native";

import { useTheme } from "./theme";

import Toast from "../app/(app)/components/toast";

export type ToastType = "success" | "warning" | "error" | "info";

interface ToastMessage {
  id: number;
  message: string;
  type?: ToastType;
}

const ToastsContext = createContext<{
  toast: (message: string, type?: "success" | "warning" | "error" | "info") => void;
}>({
  toast: () => { },
})

export function ToastsProvider({ children }: { children: React.ReactNode | React.ReactNode[] }) {
  const { styles } = useTheme();

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const toast = useCallback((message: string, type?: ToastType) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }

  return (
    <ToastsContext.Provider value={{ toast }}>
      {children}
      {toasts && (
        <View style={styles.toastContainer}>
          {toasts.map((item, index) =>
            <Toast
              key={item.id}
              message={item.message}
              type={item?.type}
              index={index}
              onClose={() => removeToast(item.id)}
            />
          )}
        </View>
      )}

    </ToastsContext.Provider>
  )
}

export function useToasts() {
  return useContext(ToastsContext);
}