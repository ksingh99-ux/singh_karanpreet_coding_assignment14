import type { Meta, StoryObj } from '@storybook/react';
import { TableFooter } from './TableFooter';

const meta: Meta<typeof TableFooter> = {
  title: 'Components/Table/TableFooter',
  component: TableFooter,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
  decorators: [
    (Story) => (
      <table>
        <Story />
      </table>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TableFooter>;

export const Default: Story = { args: { text: 'Table footer', colSpan: 3 } };
export const Disabled: Story = { args: { text: 'Disabled footer', disabled: true } };
