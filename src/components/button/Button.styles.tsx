import styled, { css } from "styled-components";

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
    background-color: #111;
    color: white;

    &:hover {
      background-color: #111111bb;
    }
  `,
  secondary: css`
    background-color: #dddddd;
    border: 1px solid transparent;
    color: black;

    &:hover {
      background-color: #acacac;
    }
  `,
  outline: css`
    background-color: #ffffff;
    border: 1px solid #111;
    color: black;

    &:hover {
      background-color: #ffffffda;
    }
  `,
};

export const StyledButton = styled.button<ButtonProps>`
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;

  ${(props) => ButtonVariants[props.$variant || "primary"]}
  ${(props) => ButtonSizes[props.$size || "md"]}
`;
