import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './Dropdown';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

export const Default: Story = {
  args: {
    placeholder: 'Select an option',
    options: ['Option 1', 'Option 2', 'Option 3'],
  },
};
export const Disabled: Story = {
  args: { placeholder: 'Disabled', options: ['Option 1'], disabled: true },
};
