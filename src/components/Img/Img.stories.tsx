import type { Meta, StoryObj } from '@storybook/react';
import { Img } from './Img';

const meta: Meta<typeof Img> = {
  title: 'Components/Img',
  component: Img,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof Img>;

export const Default: Story = { args: { alt: 'placeholder image', width: '400px' } };
export const Small: Story = { args: { alt: 'small image', width: '200px' } };
export const Disabled: Story = { args: { alt: 'disabled image', disabled: true } };
