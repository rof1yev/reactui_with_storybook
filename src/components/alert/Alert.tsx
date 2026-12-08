import { StyledAlert } from "./Alert.styles";

interface AlertProps {
  message: string;
  type: "info" | "success" | "warning" | "error";
  disabled?: boolean;
}

export default function Alert({
  message,
  type,
  disabled,
  ...props
}: AlertProps) {
  return (
    <StyledAlert $type={type} $disabled={disabled} {...props}>
      {message}
    </StyledAlert>
  );
}
