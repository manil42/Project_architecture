import React from "react";
import type { Meta, StoryObj } from '@storybook/react-vite';
import TextField from "./TextField.component";
// import { ILearningThemeProvider } from "./../../../../hooks";

const meta: Meta<typeof TextField> = {
  component: TextField,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      // <ILearningThemeProvider>
        <Story />
      // </ILearningThemeProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TextField>;

export const RequiredTextField: Story = {
  args: {
    required: true,
    id: "outlined-required",
    label: "Required",
    defaultValue: "Hello World",
  },
};

export const ValidationTextField: Story = {
  args: {
    error: true,
    id: "outlined-error",
    label: "Error",
    defaultValue: "Hello World",
  },
};