import React from 'react';
import { X } from 'lucide-react';
import styles from './Chip.module.css';

export interface ChipProps {
  label: string;
  onDelete?: () => void;
  color?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  size?: 'small' | 'medium';
  variant?: 'filled' | 'outlined';
  icon?: React.ReactNode;
  deleteIcon?: React.ReactNode;
  className?: string;
  sx?: React.CSSProperties;
  disabled?: boolean;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  onDelete,
  color = 'default',
  size = 'medium',
  variant = 'filled',
  icon,
  deleteIcon = <X size={18} />,
  className,
  sx,
  disabled = false,
}) => {
  return (
    <div
      className={`${styles.chip} ${styles[`chip--${color}`]} ${styles[`chip--${size}`]} ${styles[`chip--${variant}`]} ${
        disabled ? styles[`chip--disabled`] : ''
      } ${onDelete ? styles[`chip--deletable`] : ''} ${className || ''}`}
      style={sx}
    >
      {icon && <span className={styles.chip__icon}>{icon}</span>}
      <span className={styles.chip__label}>{label}</span>
      {onDelete && !disabled && (
        <button
          type="button"
          className={styles.chip__delete}
          onClick={onDelete}
          aria-label="Delete"
        >
          {deleteIcon}
        </button>
      )}
    </div>
  );
};
