import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { label: 'View My Work', variant: 'primary' },
};

export const Secondary: Story = {
  args: { label: 'Contact Me', variant: 'secondary' },
};

export const AsLink: Story = {
  args: { label: 'GitHub', href: 'https://github.com/ksingh99-ux' },
};

export const Disabled: Story = {
  args: { label: 'Disabled', disabled: true },
};
