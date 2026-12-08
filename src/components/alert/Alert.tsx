import { StyledAlert } from "./Alert.styles";

interface AlertProps {
  message: string;
  type: "info" | "success" | "warning" | "error";
}

export default function Alert({ message, type, ...props }: AlertProps) {
  return (
    <StyledAlert $type={type} {...props}>
      {message}
    </StyledAlert>
  );
}
