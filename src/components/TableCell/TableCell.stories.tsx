import type { Meta, StoryObj } from '@storybook/react';
import { TableCell } from './TableCell';

const meta: Meta<typeof TableCell> = {
  title: 'Components/Table/TableCell',
  component: TableCell,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
  decorators: [
    (Story) => (
      <table>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TableCell>;

export const Default: Story = { args: { text: 'Cell text' } };
export const Disabled: Story = { args: { text: 'Disabled cell', disabled: true } };
