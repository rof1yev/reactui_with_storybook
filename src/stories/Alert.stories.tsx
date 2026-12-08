import type { Meta, StoryObj } from "@storybook/react";
import Alert from "../components/alert/Alert";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],

  parameters: {
    docs: {
      description: {
        component: `
          The **Alert** component is used to display important messages and notifications to users.

          It supports four types of messages and a disabled state.

          ### Types
          - **info**: Informational messages.
          - **success**: Messages indicating a successful operation.
          - **warning**: Messages that require attention.
          - **error**: Messages indicating an error or failure.

          ### Props

          | Prop      | Type                                       | Default    | Description                                    |
          | --------- | ------------------------------------------ | ---------- | ---------------------------------------------- |
          | type      | "info" | "success" | "warning" | "error"   | "info      | Visual style of the alert.                     |
          | message   | string                                     | Required   | Text displayed inside the alert.               |
          | disabled  | boolean                                    | false      | Applies the disabled appearance to the alert.  |

          ### Usage

          \`\`\`tsx
          <Alert
            type="success"
            message="Your account has been created successfully."
          />
          \`\`\`
        `,
      },
    },
  },
  argTypes: {
    type: {
      control: "select",
      options: ["info", "success", "warning", "error"],
      description: "Visual style of the alert.",
    },
    message: {
      control: "text",
      description: "Text displayed inside the alert.",
    },
    disabled: {
      control: "boolean",
      description: "Applies the disabled appearance to the alert.",
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;

type StoryAlert = StoryObj<typeof meta>;

export const Info: StoryAlert = {
  args: { type: "info", message: "You have 4 new message", disabled: false },
};

export const Success: StoryAlert = {
  args: {
    type: "success",
    message: "You have successful created your account",
  },
};

export const Warning: StoryAlert = {
  args: { type: "warning", message: "You have to update new version" },
};

export const Error: StoryAlert = {
  args: { type: "error", message: "Transaction filed" },
};
