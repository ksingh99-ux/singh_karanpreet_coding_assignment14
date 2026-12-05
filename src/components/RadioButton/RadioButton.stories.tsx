import type { Meta, StoryObj } from '@storybook/react';
import { RadioButton } from './RadioButton';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof RadioButton>;

export const Default: Story = {
  args: { label: 'Option 1', name: 'demo', value: 'option1' },
};
export const Checked: Story = {
  args: {
    label: 'Checked option',
    name: 'demo2',
    value: 'option2',
    defaultChecked: true,
  },
};
export const Disabled: Story = {
  args: { label: 'Disabled option', name: 'demo3', value: 'option3', disabled: true },
};
