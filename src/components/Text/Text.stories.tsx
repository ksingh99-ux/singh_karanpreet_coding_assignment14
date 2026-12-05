import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = { args: { text: 'This is some text' } };
export const Disabled: Story = { args: { text: 'Disabled text', disabled: true } };
