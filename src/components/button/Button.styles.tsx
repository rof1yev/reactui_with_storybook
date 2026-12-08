import styled, { css } from "styled-components";

interface ButtonProps {
  $variant?: "primary" | "secondary";
  $size?: "sm" | "lg";
}

export const StyledButton = styled.button<ButtonProps>`
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;

  ${(props) => {
    switch (props.$variant) {
      case "primary":
        return css`
          background-color: #111;
          color: white;

          &:hover {
            background-color: #111111bb;
          }
        `;
      case "secondary":
        return css`
          background-color: #ffffff;
          border: 1px solid #111;
          color: black;

          &:hover {
            background-color: #ffffffda;
          }
        `;
    }

    switch (props.$size) {
      case "lg":
        return css`
          padding: 14px 24px;
          font-size: 18px;
        `;
      case "sm":
        return css`
          padding: 6px 16px;
          font-size: 12px;
        `;
    }
  }}
`;
