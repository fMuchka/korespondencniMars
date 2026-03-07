import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../../test-utils';
import userEvent from '@testing-library/user-event';
import { Table, TableContainer, TableHead, TableBody, TableRow, TableCell } from '../Table/Table';

describe('Table', () => {
  const SimpleTable = () => (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell component="th">Name</TableCell>
            <TableCell component="th">Age</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>John</TableCell>
            <TableCell>30</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Jane</TableCell>
            <TableCell>28</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );

  it('renders table container', () => {
    const { container } = render(<SimpleTable />);
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('renders table element', () => {
    const { container } = render(<SimpleTable />);
    expect(container.querySelector('table')).toBeInTheDocument();
  });

  it('renders table head section', () => {
    render(<SimpleTable />);
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
  });

  it('renders table body section', () => {
    render(<SimpleTable />);
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
  });

  it('renders table rows', () => {
    render(<SimpleTable />);
    expect(screen.getAllByRole('row')).toHaveLength(3);
  });

  it('renders table cells with content', () => {
    render(<SimpleTable />);
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('renders table cell with th component', () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableCell component="th">Header</TableCell>
          </TableRow>
        </TableHead>
      </Table>
    );
    expect(screen.getByRole('columnheader')).toBeInTheDocument();
  });

  it('renders table cell with td component', () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>Data</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    expect(screen.getByText('Data')).toBeInTheDocument();
  });

  it('renders TableRow with hover state', () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow hover>
            <TableCell>Hoverable</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const row = container.querySelector('tr');
    expect(row?.className).toContain('table__row--hover');
  });

  it('renders TableRow with selected state', () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow selected>
            <TableCell>Selected</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const row = container.querySelector('tr');
    expect(row?.className).toContain('table__row--selected');
  });

  it('handles TableRow click event', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow onClick={handleClick}>
            <TableCell>Click me</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const row = container.querySelector('tr');
    if (row) await user.click(row);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('renders table cell with different alignments', () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell align="left">Left</TableCell>
            <TableCell align="center">Center</TableCell>
            <TableCell align="right">Right</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    expect(screen.getByText('Left')).toBeInTheDocument();
    expect(screen.getByText('Center')).toBeInTheDocument();
    expect(screen.getByText('Right')).toBeInTheDocument();
  });

  it('accepts custom className on containers', () => {
    const { container } = render(
      <TableContainer className="custom-container">
        <Table className="custom-table">Content</Table>
      </TableContainer>
    );
    expect(container.querySelector('div.custom-container')).toBeInTheDocument();
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(
      <TableContainer sx={{ padding: 8 }}>
        <Table sx={{ width: '100%' }}>Content</Table>
      </TableContainer>
    );
    expect(container.querySelector('div')).toBeInTheDocument();
    expect(container.querySelector('table')).toBeInTheDocument();
  });

  it('forwards refs correctly', () => {
    const containerRef = React.createRef<HTMLDivElement>();
    const tableRef = React.createRef<HTMLTableElement>();
    const headRef = React.createRef<HTMLTableSectionElement>();
    const bodyRef = React.createRef<HTMLTableSectionElement>();
    const rowRef = React.createRef<HTMLTableRowElement>();

    render(
      <TableContainer ref={containerRef}>
        <Table ref={tableRef}>
          <TableHead ref={headRef}>
            <TableRow ref={rowRef}>
              <TableCell>H</TableCell>
            </TableRow>
          </TableHead>
          <TableBody ref={bodyRef}>
            <TableRow>
              <TableCell>B</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    );

    expect(containerRef.current).toBeInstanceOf(HTMLDivElement);
    expect(tableRef.current).toBeInstanceOf(HTMLTableElement);
    expect(headRef.current).toBeInstanceOf(HTMLTableSectionElement);
    expect(bodyRef.current).toBeInstanceOf(HTMLTableSectionElement);
    expect(rowRef.current).toBeInstanceOf(HTMLTableRowElement);
  });
});
