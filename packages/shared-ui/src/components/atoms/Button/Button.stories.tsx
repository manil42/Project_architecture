import React from "react";
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from "./Button.component";
// import { ILearningThemeProvider } from "./../../../../hooks";

const meta: Meta<typeof Button> = {
  component: Button,
  tags: ['autodocs'],
  // decorators: [
  //   (Story) => (
  //     <ILearningThemeProvider>
  //       <Story />
  //     </ILearningThemeProvider>
  //   ),
  // ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "Button",
    variant: "contained",
  },
};

export const Secondary: Story = {
  args: {
    children: "Button",
    color: "secondary",
    variant: "text",
  },
};

export const Disabled: Story = {
  args: {
    children: "Button",
    variant: "contained",
    disabled: true,
  },
};

export const Large: Story = {
  args: {
    size: "large",
    variant: "contained",
    children: "Button",
  },
};
export const Medium: Story = {
  args: {
    size: "medium",
    variant: "contained",
    children: "Button",
  },
};

export const Small: Story = {
  args: {
    size: "small",
    variant: "contained",
    children: "Button",
  },
};

// export const StartIconButton: Story = {
//   args: {
//     size: "large",
//     variant: "contained",
//     startIcon: <AddIcon />,
//     children: "Button",
//   },
// };

// export const EndIconButton: Story = {
//   args: {
//     size: "large",
//     variant: "contained",
//     endIcon: <AddIcon />,
//     children: "Button",
//   },
// };
