import type { ButtonHTMLAttributes } from "react";
import { StyledButton } from "./Button.styles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant: "primary" | "secondary";
}

export default function Button({
  label,
  variant = "primary",
  onClick,
  ...props
}: ButtonProps) {
  return (
    <StyledButton $variant={variant} onClick={onClick} {...props}>
      {label}
    </StyledButton>
  );
}
