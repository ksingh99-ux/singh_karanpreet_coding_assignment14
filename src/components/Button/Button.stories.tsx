import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = { args: { label: 'Click me' } };
export const CustomColour: Story = {
  args: { label: 'Green Button', backgroundColor: '#2e7d32' },
};
export const Disabled: Story = { args: { label: 'Disabled', disabled: true } };
