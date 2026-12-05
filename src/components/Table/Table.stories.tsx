import type { Meta, StoryObj } from '@storybook/react';
import { Table } from './Table';
import { TableHeader } from '../TableHeader';
import { TableRow } from '../TableRow';
import { TableFooter } from '../TableFooter';

const meta: Meta<typeof Table> = {
  title: 'Components/Table/Table',
  component: Table,
  tags: ['autodocs'],
  argTypes: { backgroundColor: { control: 'color' } },
};

export default meta;
type Story = StoryObj<typeof Table>;

const renderTable: Story['render'] = (args) => (
  <Table {...args}>
    <TableHeader columns={['Name', 'Age', 'City']} disabled={args.disabled} />
    <tbody>
      <TableRow cells={['Karan', '22', 'Winnipeg']} disabled={args.disabled} />
      <TableRow cells={['Alex', '25', 'Toronto']} disabled={args.disabled} />
    </tbody>
    <TableFooter text="2 people" colSpan={3} disabled={args.disabled} />
  </Table>
);

export const Default: Story = { args: { disabled: false }, render: renderTable };
export const Disabled: Story = { args: { disabled: true }, render: renderTable };
