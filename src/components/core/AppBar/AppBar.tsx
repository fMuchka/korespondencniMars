import React, { forwardRef } from 'react';
import styles from './AppBar.module.css';

export interface AppBarProps {
  children: React.ReactNode;
  position?: 'fixed' | 'absolute' | 'sticky' | 'static' | 'relative';
  color?: 'default' | 'primary' | 'secondary' | 'transparent';
  elevation?: number;
  className?: string;
  sx?: React.CSSProperties;
}

export const AppBar = forwardRef<HTMLElement, AppBarProps>(
  ({ children, position = 'fixed', color = 'primary', elevation = 4, className, sx }, ref) => {
    const elevationClass = elevation > 0 ? styles[`appBar--elevation-${elevation}`] : '';

    return (
      <header
        ref={ref}
        className={`${styles.appBar} ${styles[`appBar--${position}`]} ${styles[`appBar--${color}`]} ${elevationClass} ${
          className || ''
        }`}
        style={sx}
      >
        {children}
      </header>
    );
  }
);

AppBar.displayName = 'AppBar';
