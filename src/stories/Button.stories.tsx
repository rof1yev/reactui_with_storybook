import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import Button from "../components/button/Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],

  parameters: {
    docs: {
      description: {
        component: `
          The **Button** component is a reusable button designed for consistent interactions throughout the application.

          It supports three visual variants, three sizes, and a disabled state.

          ### Variants
          - **primary**: Main action button with a dark background.
          - **secondary**: Secondary action button with a light background.
          - **outline**: Button with an outlined appearance.

          ### Sizes
          - **sm**: Small button.
          - **md**: Medium button (default).
          - **lg**: Large button.

          ### Props

          | Prop      | Type        |  Default                              | Description                                    |
          | --------- | ----------- | --------------------------------------| ---------------------------------------------- |
          | label     | string      | Required                              | Text displayed inside the button.              |
          | variant   | "primary"   | "secondary" | "outline" | "primary"   | Visual style of the button.                    |
          | size      | "sm"        | "md" | "lg" | "md"                    | Size of the button.                            |
          | disabled  | boolean     | false                                 | Disables the button and prevents interaction.  |
          | onClick   | function    | undefined                             | Callback executed when the button is clicked.  |

          The component also supports standard HTML button attributes, including \`type\`, \`className\`, and \`aria-label\`.

          ### Usage

          \`\`\`tsx
          <Button
            label="Save changes"
            variant="primary"
            size="md"
            onClick={() => console.log("Saved")}
          />
          \`\`\`
        `,
      },
    },
  },

  argTypes: {
    label: {
      control: "text",
      description: "Text displayed inside the button.",
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline"],
      description: "Visual style of the button.",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the button.",
    },
    disabled: {
      control: "boolean",
      description: "Disables the button and prevents interaction.",
    },
    onClick: {
      action: "clicked",
      description: "Callback executed when the button is clicked.",
    },
  },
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
