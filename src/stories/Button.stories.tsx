import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import Button from "../components/button/Button";

const meta = {
  title: "Components/Button",
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type StoryButton = StoryObj<typeof meta>;

export const Primary: StoryButton = {
  args: {
    label: "Click me",
    variant: "primary",
    size: "md",
    onClick: fn(() => console.log("primary button")),
  },
};

export const Secondary: StoryButton = {
  args: {
    label: "Click me",
    variant: "secondary",
    size: "md",
    onClick: fn(() => console.log("secondary button")),
  },
};

export const Outline: StoryButton = {
  args: {
    label: "Click me",
    variant: "outline",
    size: "md",
    onClick: fn(() => console.log("outline button")),
  },
};

export const Large: StoryButton = {
  args: {
    label: "Click me",
    variant: "primary",
    size: "lg",
    onClick: fn(() => console.log("Large button")),
  },
};

export const Small: StoryButton = {
  args: {
    label: "Click me",
    variant: "primary",
    size: "sm",
    onClick: fn(() => console.log("Small button")),
  },
};
