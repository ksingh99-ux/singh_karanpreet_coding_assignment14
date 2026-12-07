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

export const WithLinkAndTechList: Story = {
  args: {
    title: 'UI Garden',
    text: 'A reusable React component library with Storybook and tests.',
    imageUrl: '/images/ui-garden.svg',
    link: 'https://github.com/ksingh99-ux/singh_karanpreet_ui_garden',
    linkText: 'View on GitHub',
    tags: ['React', 'TypeScript', 'Storybook'],
  },
};

export const Disabled: Story = {
  args: {
    title: 'Disabled card',
    text: 'This card is disabled.',
    link: 'https://github.com',
    tags: ['React'],
    disabled: true,
  },
};
