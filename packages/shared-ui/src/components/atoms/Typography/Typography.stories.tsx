import React from "react";
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from "./Typography.component";
// import { ILearningThemeProvider } from "./../../../../hooks";

const meta: Meta<typeof Typography> = {
  component: Typography,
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
type Story = StoryObj<typeof Typography>;

export const h1: Story = {
  args: {
    variant: "h1",
    children: "H1",
  },
};

export const h2: Story = {
  args: {
    variant: "h2",
    children: "H2",
  },
};

export const h3: Story = {
  args: {
    variant: "h3",
    children: "H3",
  },
};

export const h4: Story = {
  args: {
    variant: "h4",
    children: "H4",
  },
};

export const h5: Story = {
  args: {
    variant: "h5",
    children: "H5",
  },
};

export const h6: Story = {
  args: {
    variant: "h6",
    children: "H6",
  },
};

export const subtitle1: Story = {
  args: {
    variant: "subtitle1",
    children: "Subtitle1",
  },
};

export const subtitle2: Story = {
  args: {
    variant: "subtitle2",
    children: "Subtitle2",
  },
};

export const body1: Story = {
  args: {
    variant: "body1",
    children: "Body1",
  },
};

export const body2: Story = {
  args: {
    variant: "body2",
    children: "Body2",
  },
};
