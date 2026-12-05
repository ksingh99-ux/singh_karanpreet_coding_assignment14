import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: { title: 'Card title', text: 'This is some card text.' },
};
export const Disabled: Story = {
  args: { title: 'Disabled card', text: 'This card is disabled.', disabled: true },
};
