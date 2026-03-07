import React, { forwardRef } from 'react';
import styles from './Table.module.css';

export interface TableProps {
  children: React.ReactNode;
  className?: string;
  sx?: React.CSSProperties;
}

export interface TableContainerProps {
  children: React.ReactNode;
  className?: string;
  sx?: React.CSSProperties;
}

export interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
  sx?: React.CSSProperties;
}

export interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
  sx?: React.CSSProperties;
}

export interface TableRowProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  selected?: boolean;
  onClick?: (event: React.MouseEvent<HTMLTableRowElement>) => void;
  sx?: React.CSSProperties;
}

export interface TableCellProps {
  children?: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
  colSpan?: number;
  component?: 'td' | 'th';
  sx?: React.CSSProperties;
}

export const TableContainer = forwardRef<HTMLDivElement, TableContainerProps>(
  ({ children, className, sx }, ref) => {
    return (
      <div ref={ref} className={`${styles.tableContainer} ${className || ''}`} style={sx}>
        {children}
      </div>
    );
  }
);

TableContainer.displayName = 'TableContainer';

export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ children, className, sx }, ref) => {
    return (
      <table ref={ref} className={`${styles.table} ${className || ''}`} style={sx}>
        {children}
      </table>
    );
  }
);

Table.displayName = 'Table';

export const TableHead = forwardRef<HTMLTableSectionElement, TableHeadProps>(
  ({ children, className }, ref) => {
    return (
      <thead ref={ref} className={`${styles.table__head} ${className || ''}`}>
        {children}
      </thead>
    );
  }
);

TableHead.displayName = 'TableHead';

export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ children, className }, ref) => {
    return (
      <tbody ref={ref} className={`${styles.table__body} ${className || ''}`}>
        {children}
      </tbody>
    );
  }
);

TableBody.displayName = 'TableBody';

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ children, className, hover = false, selected = false, onClick, sx }, ref) => {
    return (
      <tr
        ref={ref}
        className={`${styles.table__row} ${hover ? styles[`table__row--hover`] : ''} ${
          selected ? styles[`table__row--selected`] : ''
        } ${className || ''}`}
        onClick={onClick}
        style={sx}
      >
        {children}
      </tr>
    );
  }
);

TableRow.displayName = 'TableRow';

export const TableCell = forwardRef<
  HTMLTableCellElement,
  TableCellProps & { component?: 'td' | 'th' }
>(({ children, align = 'left', className, colSpan, component = 'td', sx }, ref) => {
  const cellClassName = `${styles.table__cell} ${styles[`table__cell--align${align.charAt(0).toUpperCase() + align.slice(1)}`]} ${className || ''}`;

  if (component === 'th') {
    return (
      <th ref={ref} className={cellClassName} colSpan={colSpan} style={sx}>
        {children}
      </th>
    );
  }

  return (
    <td ref={ref} className={cellClassName} colSpan={colSpan}>
      {children}
    </td>
  );
});

TableCell.displayName = 'TableCell';
