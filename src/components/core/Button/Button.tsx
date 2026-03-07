import { ButtonHTMLAttributes, ReactNode, forwardRef } from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary' | 'error' | 'success' | 'info' | 'warning' | 'inherit';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'text',
      color = 'primary',
      size = 'medium',
      fullWidth = false,
      startIcon,
      endIcon,
      className = '',
      children,
      disabled,
      type = 'button',
      ...rest
    },
    ref
  ) => {
    const classNames = [
      styles.arkButton,
      styles[`arkButton--${variant}`],
      styles[`arkButton--${color}`],
      styles[`arkButton--${size}`],
      fullWidth && styles[`arkButton--fullWidth`],
      disabled && styles[`arkButton--disabled`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button ref={ref} className={classNames} disabled={disabled} type={type} {...rest}>
        {startIcon && <span className={styles[`arkButton__icon--start`]}>{startIcon}</span>}
        {children}
        {endIcon && <span className={styles[`arkButton__icon--end`]}>{endIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
