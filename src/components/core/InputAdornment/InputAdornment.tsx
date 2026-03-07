import React from 'react';
import styles from './InputAdornment.module.css';

export interface InputAdornmentProps {
  children: React.ReactNode;
  position?: 'start' | 'end';
  className?: string;
}

export const InputAdornment: React.FC<InputAdornmentProps> = ({
  children,
  position = 'start',
  className,
}) => {
  return (
    <div
      className={`${styles.inputAdornment} ${styles[`inputAdornment--${position}`]} ${className || ''}`}
    >
      {children}
    </div>
  );
};
