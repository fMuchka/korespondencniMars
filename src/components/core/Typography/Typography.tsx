import { CSSProperties, ReactNode, ElementType, HTMLAttributes, forwardRef } from 'react';
import styles from './Typography.module.css';

export interface TypographyProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
  variant?:
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'body1'
    | 'body2'
    | 'subtitle1'
    | 'subtitle2'
    | 'caption'
    | 'button'
    | 'overline';
  component?: ElementType;
  color?: 'primary' | 'secondary' | 'error' | 'textPrimary' | 'textSecondary' | 'inherit';
  align?: 'left' | 'center' | 'right' | 'justify';
  gutterBottom?: boolean;
  noWrap?: boolean;
  sx?: CSSProperties;
  className?: string;
  children?: ReactNode;
}

type TypographyVariant = NonNullable<TypographyProps['variant']>;

const variantTagMap: Record<TypographyVariant, keyof HTMLElementTagNameMap> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body1: 'p',
  body2: 'p',
  subtitle1: 'span',
  subtitle2: 'span',
  caption: 'span',
  button: 'span',
  overline: 'span',
};

export const Typography = forwardRef<HTMLElement, TypographyProps>(
  (
    {
      variant = 'body1',
      component,
      color,
      align,
      gutterBottom = false,
      noWrap = false,
      sx = {},
      className = '',
      children,
      ...rest
    },
    ref
  ) => {
    // Default component based on variant
    const defaultComponent: ElementType = component ?? variantTagMap[variant];

    const Component = defaultComponent;

    const classNames = [
      styles.arkTypography,
      styles[`arkTypography--${variant}`],
      color && styles[`arkTypography--${color}`],
      align && styles[`arkTypography--${align}`],
      gutterBottom && styles[`arkTypography--gutterBottom`],
      noWrap && styles[`arkTypography--noWrap`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    // Resolve semantic colors via CSS variables so theme lives in global CSS.
    const colorStyles: CSSProperties = {};
    if (color === 'primary') colorStyles.color = 'var(--color-primary)';
    else if (color === 'secondary') colorStyles.color = 'var(--color-secondary)';
    else if (color === 'error') colorStyles.color = 'var(--color-error)';
    else if (color === 'textPrimary') colorStyles.color = 'var(--color-on-background)';
    else if (color === 'textSecondary') colorStyles.color = 'var(--color-outline)';

    return (
      <Component ref={ref} className={classNames} style={{ ...colorStyles, ...sx }} {...rest}>
        {children}
      </Component>
    );
  }
);

Typography.displayName = 'Typography';
