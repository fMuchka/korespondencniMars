import { CSSProperties, HTMLAttributes, ReactNode, forwardRef } from 'react';
import styles from './Paper.module.css';

export interface PaperProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  elevation?: number;
  variant?: 'elevation' | 'outlined';
  square?: boolean;
  sx?: CSSProperties & Record<string, unknown>;
}

export const Paper = forwardRef<HTMLDivElement, PaperProps>(
  (
    {
      children,
      elevation = 1,
      variant = 'elevation',
      square = false,
      sx = {},
      className = '',
      ...rest
    },
    ref
  ) => {
    const classNames = [
      styles.arkPaper,
      styles[`arkPaper--${variant}`],
      variant === 'elevation' && styles[`arkPaper--elevation-${elevation}`],
      square && styles[`arkPaper--square`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    // Convert sx prop to inline styles (simplified)
    const convertedStyles: CSSProperties = {};
    Object.entries(sx as Record<string, unknown>).forEach(([key, value]) => {
      if (key === 'p')
        convertedStyles.padding =
          typeof value === 'number' ? `${value * 8}px` : (value as CSSProperties['padding']);
      else if (key === 'mb') {
        convertedStyles.marginBottom =
          typeof value === 'number' ? `${value * 8}px` : (value as CSSProperties['marginBottom']);
      } else if (key === 'boxShadow') {
        convertedStyles.boxShadow = value as CSSProperties['boxShadow'];
      } else if (key === 'width') {
        convertedStyles.width = value as CSSProperties['width'];
      } else if (key === 'maxWidth') {
        convertedStyles.maxWidth = value as CSSProperties['maxWidth'];
      } else {
        (convertedStyles as Record<string, unknown>)[key] = value;
      }
    });

    return (
      <div ref={ref} className={classNames} style={convertedStyles} {...rest}>
        {children}
      </div>
    );
  }
);

Paper.displayName = 'Paper';
