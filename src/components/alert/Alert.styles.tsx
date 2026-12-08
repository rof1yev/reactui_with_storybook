import styled, { css } from "styled-components";

interface StyledAlertProps {
  $type: "info" | "success" | "warning" | "error";
}

const typeStyles = {
  info: css`
    background-color: #e7f3fe;
    color: #2176db;
    border: 1px solid #3bd8fd;
  `,
  success: css`
    background-color: #bffcbf;
    color: green;
    border: 1px solid green;
  `,
  warning: css`
    background-color: #f7f7b5;
    color: #a8a802;
    border: 1px solid #a8a802;
  `,
  error: css`
    background-color: #ffcece;
    color: red;
    border: 1px solid red;
  `,
};

export const StyledAlert = styled.div<StyledAlertProps>`
  padding: 12px 20px;
  border-radius: 4px;
  font-size: 1rem;
  margin: 10px 0;
  ${(props) => typeStyles[props.$type || "info"]}
`;
