import { TextInput, TextInputProps } from "react-native";

import { useTheme } from "../../../src/theme";

type TabIndexType = 0 | -1 | undefined;
type PointerEventType = "none" | "auto" | "box-none" | "box-only" | undefined;

interface DisableableTextInputProps extends TextInputProps {
  disabled?: boolean,
}

export default function DisableableTextInput(props: DisableableTextInputProps) {
  const { styles } = useTheme();

  const DISABLED_STYLE = styles.disabledInput;

  const DISABLED_PROPS = {
    editable: false,
    tabIndex: -1 as TabIndexType,
    pointerEvents: "none" as PointerEventType,
    ariaDisabled: "true",
  }

  const totalStyle = props.disabled ? { ...props.style, ...DISABLED_STYLE } : props.style
  const totalProps = props.disabled ? { ...props, style: totalStyle, ...DISABLED_PROPS } : props;

  return <TextInput {...totalProps} />
}