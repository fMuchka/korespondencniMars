import React, { forwardRef } from 'react';
import styles from './Toolbar.module.css';

export interface ToolbarProps {
  children: React.ReactNode;
  variant?: 'regular' | 'dense';
  disableGutters?: boolean;
  className?: string;
  sx?: React.CSSProperties;
}

export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(
  ({ children, variant = 'regular', disableGutters = false, className, sx }, ref) => {
    return (
      <div
        ref={ref}
        className={`${styles.toolbar} ${styles[`toolbar--${variant}`]} ${
          disableGutters ? styles[`toolbar--noGutters`] : ''
        } ${className || ''}`}
        style={sx}
      >
        {children}
      </div>
    );
  }
);

Toolbar.displayName = 'Toolbar';
