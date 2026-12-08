import styled, { css } from "styled-components";
import { themeToken } from "../../themes/theme-token";

interface ButtonProps {
  $variant?: "primary" | "secondary" | "outline";
  $size?: "sm" | "md" | "lg";
}

const ButtonSizes = {
  sm: css`
    padding: 6px 16px;
    font-size: 12px;
  `,
  md: css``,
  lg: css`
    padding: 14px 24px;
    font-size: 18px;
  `,
};

const ButtonVariants = {
  primary: css`
    background-color: ${themeToken.colors.button.primaryBg};
    color: ${themeToken.colors.button.primaryText};
    &:hover {
      background-color: ${themeToken.colors.button.primaryHover};
    }
  `,
  secondary: css`
    background-color: ${themeToken.colors.button.secondaryBg};
    color: ${themeToken.colors.button.secondaryText};
    &:hover {
      background-color: ${themeToken.colors.button.secondaryHover};
    }
  `,
  outline: css`
    background-color: ${themeToken.colors.button.outlineBg};
    border-color: ${themeToken.colors.button.outlineBorder};
    color: ${themeToken.colors.button.outlineText};
    &:hover {
      background-color: ${themeToken.colors.button.outlineHover};
    }
  `,
};

export const StyledButton = styled.button<ButtonProps>`
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 4px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:disabled {
    background-color: ${themeToken.colors.button.disabledBg};
    border-color: ${themeToken.colors.button.disabledBorder};
    color: ${themeToken.colors.button.disabledText};
    cursor: not-allowed;
    
    &:hover {
      background-color: ${themeToken.colors.button.disabledBg};
    }
  }

  ${(props) => ButtonVariants[props.$variant || "primary"]}
  ${(props) => ButtonSizes[props.$size || "md"]}
`;
