import styled, { css } from "styled-components";
import { themeToken } from "../../themes/theme-token";

interface StyledAlertProps {
  $type: "info" | "success" | "warning" | "error";
  $disabled?: boolean;
}

const typeStyles = {
  info: css`
    background-color: ${themeToken.colors.alert.infoBg};
    color: ${themeToken.colors.alert.infoText};
    border-color: ${themeToken.colors.alert.infoText};
  `,
  success: css`
    background-color: ${themeToken.colors.alert.successBg};
    color: ${themeToken.colors.alert.successText};
    border-color: ${themeToken.colors.alert.successText};
  `,
  warning: css`
    background-color: ${themeToken.colors.alert.warningBg};
    color: ${themeToken.colors.alert.warningText};
    border-color: ${themeToken.colors.alert.warningText};
  `,
  error: css`
    background-color: ${themeToken.colors.alert.errorBg};
    color: ${themeToken.colors.alert.errorText};
    border-color: ${themeToken.colors.alert.errorText};
  `,
};

export const StyledAlert = styled.div<StyledAlertProps>`
  padding: 12px 20px;
  border-radius: 4px;
  font-size: 1rem;
  margin: 10px 0;
  border: 1px solid ${themeToken.colors.alert.border};

  ${(props) => typeStyles[props.$type || "info"]}
  ${(props) =>
    props.$disabled &&
    css`
      background-color: ${themeToken.colors.alert.disabledBg};
      color: ${themeToken.colors.alert.disabledText};
      border-color: ${themeToken.colors.alert.border};
      opacity: 0.6;
      cursor: not-allowed;
    `}
`;
