import type { Meta, StoryObj } from '@storybook/react';
import { TableRow } from './TableRow';

const meta: Meta<typeof TableRow> = {
  title: 'Components/Table/TableRow',
  component: TableRow,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
  decorators: [
    (Story) => (
      <table>
        <tbody>
          <Story />
        </tbody>
      </table>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TableRow>;

export const Default: Story = { args: { cells: ['Karan', '22', 'Winnipeg'] } };
export const Disabled: Story = {
  args: { cells: ['Karan', '22', 'Winnipeg'], disabled: true },
};
