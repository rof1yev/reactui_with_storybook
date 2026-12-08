import type { Meta, StoryObj } from "@storybook/react";
import Alert from "../components/alert/Alert";

const meta = {
  title: "Components/Alert",
  component: Alert,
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
