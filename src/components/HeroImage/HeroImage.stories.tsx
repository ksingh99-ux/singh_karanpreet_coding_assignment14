import type { Meta, StoryObj } from '@storybook/react';
import { HeroImage } from './HeroImage';

const meta: Meta<typeof HeroImage> = {
  title: 'Components/HeroImage',
  component: HeroImage,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof HeroImage>;

export const Default: Story = {
  args: {
    title: 'Welcome to the UI Garden',
    text: 'A small library of react components',
  },
};
export const Disabled: Story = {
  args: { title: 'Disabled Hero', text: 'This hero is disabled', disabled: true },
};
