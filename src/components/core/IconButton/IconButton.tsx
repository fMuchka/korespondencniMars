import React, { forwardRef } from 'react';
import styles from './IconButton.module.css';

export interface IconButtonProps {
  children: React.ReactNode;
  color?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  size?: 'small' | 'medium' | 'large';
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  'aria-label'?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  sx?: React.CSSProperties;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      children,
      color = 'default',
      size = 'medium',
      onClick,
      disabled = false,
      'aria-label': ariaLabel,
      type = 'button',
      className,
      sx,
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`${styles.iconButton} ${styles[`iconButton--${color}`]} ${styles[`iconButton--${size}`]} ${
          disabled ? styles[`iconButton--disabled`] : ''
        } ${className || ''}`}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        style={sx}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
