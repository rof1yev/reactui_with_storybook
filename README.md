# UI Components Library

A reusable React UI component library built with TypeScript, Styled Components, and Storybook.

This project provides reusable, customizable, and accessible UI components for React applications.

## Features

- Reusable React components
- TypeScript support
- Styled Components for styling
- Multiple component variants and sizes
- Customizable design tokens
- Interactive component documentation with Storybook
- Component previews and controls

## Tech Stack

- React
- TypeScript
- Styled Components
- Storybook
- Lucide React (if applicable)

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd <your-project-directory>
```

Install dependencies:

```bash
npm install
```

### Run the project

Start the development server:

```bash
npm run dev
```

## Components

### Button

The Button component is a reusable button with different visual styles and sizes.

#### Variants

| Variant     | Description                                     |
| ----------- | ----------------------------------------------- |
| `primary`   | Main action button with a dark background       |
| `secondary` | Secondary action button with a light background |
| `outline`   | Button with an outlined appearance              |

#### Sizes

| Size | Description             |
| ---- | ----------------------- |
| `sm` | Small button            |
| `md` | Medium button (default) |
| `lg` | Large button            |

#### Props

| Prop       | Type                              | Default     | Description                                  |
| ---------- | --------------------------------- | ----------- | -------------------------------------------- |
| `label`    | `string`                          | Required    | Text displayed inside the button             |
| `variant`  | `primary \| secondary \| outline` | `primary`   | Visual style of the button                   |
| `size`     | `sm \| md \| lg`                  | `md`        | Size of the button                           |
| `disabled` | `boolean`                         | `false`     | Disables the button                          |
| `onClick`  | `function`                        | `undefined` | Callback executed when the button is clicked |

The Button component also supports standard HTML button attributes such as `type`, `className`, and `aria-label`.

#### Usage

```tsx
import Button from "./components/button/Button";

export default function Example() {
  return (
    <Button
      label="Save changes"
      variant="primary"
      size="md"
      onClick={() => console.log("Button clicked")}
    />
  );
}
```

### Alert

The Alert component displays important messages and notifications to users.

#### Types

| Type      | Description                     |
| --------- | ------------------------------- |
| `info`    | Informational messages          |
| `success` | Successful operations           |
| `warning` | Messages that require attention |
| `error`   | Error messages and failures     |

#### Props

| Prop       | Type                                  | Default  | Description                        |
| ---------- | ------------------------------------- | -------- | ---------------------------------- |
| `type`     | `info \| success \| warning \| error` | `info`   | Visual style of the alert          |
| `message`  | `string`                              | Required | Message displayed inside the alert |
| `disabled` | `boolean`                             | `false`  | Applies the disabled appearance    |

#### Usage

```tsx
import Alert from "./components/alert/Alert";

export default function Example() {
  return (
    <Alert
      type="success"
      message="Your account has been created successfully."
    />
  );
}
```

## Storybook

Storybook provides an interactive environment for viewing, testing, and documenting components in isolation.

### Start Storybook

```bash
npm run storybook
```

Open the local Storybook URL displayed in your terminal.

### Build Storybook

```bash
npm run build-storybook
```

Storybook documentation is generated automatically using the `autodocs` tag.

Each component has its own stories, including different variants, sizes, and states.

## Project Structure

```text
src/
├── components/
│   ├── button/
│   │   ├── Button.tsx
│   │   └── Button.styles.ts
│   └── alert/
│       ├── Alert.tsx
│       └── Alert.styles.ts
├── themes/
│   └── theme-token.ts
└── stories/
```

The project structure may vary depending on your configuration.

## Design Tokens

The library uses centralized design tokens for consistent styling across components.

```tsx
import { themeToken } from "./themes/theme-token";
```

Design tokens can be used to define colors, spacing, typography, and other design properties.

## TypeScript

All components are written in TypeScript and include type definitions for their props.

This provides type safety, autocomplete, and improved developer experience when using the components.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Add or update component stories.
5. Submit a pull request.

## License

This project is licensed under the MIT License.
