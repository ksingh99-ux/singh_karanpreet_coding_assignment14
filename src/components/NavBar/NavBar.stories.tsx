import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { NavBar } from './NavBar';

const meta: Meta<typeof NavBar> = {
  title: 'Components/NavBar',
  component: NavBar,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NavBar>;

export const Default: Story = {
  args: {
    brand: 'Karanpreet Singh',
    links: [
      { to: '/', label: 'Home' },
      { to: '/work', label: 'Work' },
      { to: '/skills', label: 'Skills' },
      { to: '/resources', label: 'Resources' },
      { to: '/setup', label: 'Developer Setup' },
    ],
  },
};
