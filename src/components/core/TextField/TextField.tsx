import React, { forwardRef } from 'react';
import styles from './TextField.module.css';

export interface TextFieldProps {
  label?: string;
  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  type?: string;
  fullWidth?: boolean;
  error?: boolean;
  helperText?: string;
  size?: 'small' | 'medium';
  disabled?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
  required?: boolean;
  name?: string;
  id?: string;
  InputProps?: {
    startAdornment?: React.ReactNode;
    endAdornment?: React.ReactNode;
    readOnly?: boolean;
  };
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  sx?: React.CSSProperties;
  className?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      value,
      onChange,
      onBlur,
      type = 'text',
      fullWidth = false,
      error = false,
      helperText,
      size = 'medium',
      disabled = false,
      autoFocus = false,
      placeholder,
      required = false,
      name,
      id,
      InputProps,
      inputProps,
      sx,
      className,
    },
    ref
  ) => {
    const inputId = id || `text-field-${Math.random().toString(36).substr(2, 9)}`;
    const isReadOnly = InputProps?.readOnly || false;

    return (
      <div
        className={`${styles.textField} ${fullWidth ? styles[`textField--fullWidth`] : ''} ${
          error ? styles[`textField--error`] : ''
        } ${disabled ? styles[`textField--disabled`] : ''} ${styles[`textField--${size}`]} ${className || ''}`}
        style={sx}
      >
        {label && (
          <label htmlFor={inputId} className={styles.textField__label}>
            {label}
            {required && <span className={styles.textField__required}>*</span>}
          </label>
        )}
        <div className={styles.textField__inputWrapper}>
          {InputProps?.startAdornment && (
            <div
              className={`${styles.textField__adornment} ${styles[`textField__adornment--start`]}`}
            >
              {InputProps.startAdornment}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            value={value ?? ''}
            onChange={onChange}
            onBlur={onBlur}
            disabled={disabled || isReadOnly}
            autoFocus={autoFocus}
            placeholder={placeholder}
            required={required}
            name={name}
            {...inputProps}
            className={styles.textField__input}
            aria-invalid={error}
            aria-describedby={helperText ? `${inputId}-helper-text` : undefined}
            readOnly={isReadOnly}
          />
          {InputProps?.endAdornment && (
            <div
              className={`${styles.textField__adornment} ${styles[`textField__adornment--end`]}`}
            >
              {InputProps.endAdornment}
            </div>
          )}
        </div>
        {helperText && (
          <div
            id={`${inputId}-helper-text`}
            className={`${styles.textField__helperText} ${error ? styles[`textField__helperText--error`] : ''}`}
          >
            {helperText}
          </div>
        )}
      </div>
    );
  }
);

TextField.displayName = 'TextField';
