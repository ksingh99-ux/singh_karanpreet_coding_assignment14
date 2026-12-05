import type { Meta, StoryObj } from '@storybook/react';
import { TableHeader } from './TableHeader';

const meta: Meta<typeof TableHeader> = {
  title: 'Components/Table/TableHeader',
  component: TableHeader,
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
type Story = StoryObj<typeof TableHeader>;

export const Default: Story = { args: { columns: ['Name', 'Age', 'City'] } };
export const Disabled: Story = {
  args: { columns: ['Name', 'Age', 'City'], disabled: true },
};
