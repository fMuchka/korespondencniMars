import React, { forwardRef, useMemo, useState, useEffect } from 'react';
import { Combobox } from '@ark-ui/react/combobox';
import { createListCollection } from '@ark-ui/react/collection';
import { ChevronDown, X } from 'lucide-react';
import styles from './Autocomplete.module.css';

export interface AutocompleteOption {
  label: string;
  value: string;
}

// For compatibility with MUI's Autocomplete renderInput pattern
export interface AutocompleteRenderInputParams {
  id?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'small' | 'medium';
  error?: boolean;
  label?: string;
  helperText?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  InputProps?: {
    startAdornment?: React.ReactNode;
    endAdornment?: React.ReactNode;
  };
}

export interface AutocompleteProps<T = AutocompleteOption> {
  options: T[];
  value?: T | T[] | string | null;
  onChange?: (event: React.SyntheticEvent, value: T | T[] | string | null) => void;
  inputValue?: string;
  onInputChange?: (event: React.SyntheticEvent, value: string) => void;
  getOptionLabel?: (option: T) => string;
  getOptionValue?: (option: T) => string;
  getOptionDisabled?: (option: T) => boolean;
  renderOption?: (props: React.HTMLAttributes<HTMLElement>, option: T) => React.ReactNode;
  multiple?: boolean;
  disabled?: boolean;
  placeholder?: string;
  label?: string;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  size?: 'small' | 'medium';
  className?: string;
  renderInput?: (params: AutocompleteRenderInputParams) => React.ReactNode;
}

function AutocompleteInner<T = AutocompleteOption>(
  props: AutocompleteProps<T> & { forwardedRef?: React.Ref<HTMLDivElement> }
) {
  const {
    options,
    value,
    onChange,
    inputValue: controlledInputValue,
    onInputChange,
    getOptionLabel = (option: T) =>
      typeof option === 'string' ? option : (option as AutocompleteOption).label,
    getOptionValue: getOptionValueProp,
    getOptionDisabled,
    renderOption,
    multiple = false,
    disabled = false,
    placeholder = 'Select...',
    label,
    error = false,
    helperText,
    fullWidth = false,
    size = 'medium',
    className,
    renderInput,
    forwardedRef,
  } = props;

  const [internalInputValue, setInternalInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const isControlledInput = controlledInputValue !== undefined;
  const actualInputValue = isControlledInput ? controlledInputValue : internalInputValue;

  // Update internal input when controlled value changes
  useEffect(() => {
    if (!isControlledInput && value) {
      if (typeof value === 'string') {
        setInternalInputValue(value);
      } else if (!Array.isArray(value)) {
        setInternalInputValue(getOptionLabel(value as T));
      }
    }
  }, [value, isControlledInput, getOptionLabel]);

  const getOptionValue = React.useCallback(
    (option: T): string => {
      if (getOptionValueProp) return getOptionValueProp(option);
      if (typeof option === 'string') return option;
      return (option as AutocompleteOption).value || String(option);
    },
    [getOptionValueProp]
  );

  const selectedValues = useMemo<string[]>(() => {
    if (!value) return [];
    if (typeof value === 'string') return [value];
    return Array.isArray(value)
      ? value.map((opt) => getOptionValue(opt as T))
      : [getOptionValue(value as T)];
  }, [value, getOptionValue]);

  const items = options.map((option) => ({
    label: getOptionLabel(option),
    value: getOptionValue(option),
    disabled: getOptionDisabled?.(option) || false,
    original: option,
  }));

  const collection = useMemo(() => createListCollection({ items }), [items]);

  const openDropdown = () => {
    if (!disabled) {
      setIsOpen(true);
    }
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const customInput = renderInput?.({
    disabled,
    fullWidth,
    size,
    error,
    label,
    helperText,
    inputProps: {
      placeholder,
      onFocus: openDropdown,
      onClick: openDropdown,
      onKeyDown: (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          openDropdown();
        }
      },
      onBlur: () => {
        // Delay close so option click can complete after input blur.
        setTimeout(closeDropdown, 0);
      },
    },
    InputProps: {},
  });

  const handleValueChange = (details: { value: string[] }) => {
    if (multiple) {
      const selectedOptions = details.value
        .map((val: string) => options.find((opt) => getOptionValue(opt) === val))
        .filter(Boolean) as T[];
      onChange?.({} as React.SyntheticEvent, selectedOptions);
    } else {
      const selectedOption = options.find((opt) => getOptionValue(opt) === details.value[0]);
      onChange?.({} as React.SyntheticEvent, selectedOption || null);
    }
  };

  const handleInputChange = (details: { inputValue: string }) => {
    if (isControlledInput) {
      onInputChange?.({} as React.SyntheticEvent, details.inputValue);
    } else {
      setInternalInputValue(details.inputValue);
    }
  };

  return (
    <div
      ref={forwardedRef}
      className={`${styles.autocomplete} ${fullWidth ? styles[`autocomplete--fullWidth`] : ''} ${
        error ? styles[`autocomplete--error`] : ''
      } ${disabled ? styles[`autocomplete--disabled`] : ''} ${className || ''}`}
    >
      <Combobox.Root
        collection={collection}
        value={selectedValues}
        multiple={multiple}
        disabled={disabled}
        positioning={{ sameWidth: true }}
        open={isOpen}
        inputValue={actualInputValue}
        onInputValueChange={handleInputChange}
        onOpenChange={(details: { open: boolean }) => setIsOpen(details.open)}
        onValueChange={handleValueChange}
      >
        {customInput ? (
          <Combobox.Control>{customInput}</Combobox.Control>
        ) : (
          <>
            {label && (
              <Combobox.Label className={styles.autocomplete__label}>{label}</Combobox.Label>
            )}
            <Combobox.Control className={styles.autocomplete__control}>
              <Combobox.Input
                className={styles.autocomplete__input}
                placeholder={placeholder}
                aria-invalid={error}
              />
              <Combobox.Trigger className={styles.autocomplete__trigger}>
                <ChevronDown size={20} />
              </Combobox.Trigger>
              <Combobox.ClearTrigger className={styles.autocomplete__clear}>
                <X size={16} />
              </Combobox.ClearTrigger>
            </Combobox.Control>
          </>
        )}
        <Combobox.Positioner>
          <Combobox.Content className={styles.autocomplete__content}>
            {items.map((item, idx) => {
              return renderOption ? (
                <Combobox.Item key={idx} item={item} className={styles.autocomplete__item}>
                  {renderOption({ className: styles.autocomplete__item }, item.original)}
                </Combobox.Item>
              ) : (
                <Combobox.Item key={idx} item={item} className={styles.autocomplete__item}>
                  <Combobox.ItemText>{item.label}</Combobox.ItemText>
                  <Combobox.ItemIndicator className={styles[`autocomplete__indicator`]}>
                    ✓
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              );
            })}
          </Combobox.Content>
        </Combobox.Positioner>
      </Combobox.Root>
      {helperText && (
        <div
          className={`${styles['autocomplete__helper-text']} ${
            error ? styles[`autocomplete__helper-text--error`] : ''
          }`}
        >
          {helperText}
        </div>
      )}
    </div>
  );
}

// Wrapper component for generic type support
const AutocompleteForwardRef = forwardRef(function AutocompleteComponent<T>(
  props: AutocompleteProps<T>,
  ref: React.Ref<HTMLDivElement>
) {
  return <AutocompleteInner {...props} forwardedRef={ref} />;
});

export const Autocomplete = AutocompleteForwardRef as <T = AutocompleteOption>(
  props: AutocompleteProps<T> & { ref?: React.Ref<HTMLDivElement> }
) => React.ReactElement;
