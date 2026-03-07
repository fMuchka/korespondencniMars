import { CSSProperties, HTMLAttributes, ReactNode, forwardRef } from 'react';
import styles from './Container.module.css';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  disableGutters?: boolean;
  fixed?: boolean;
  sx?: CSSProperties;
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      children,
      maxWidth = 'lg',
      disableGutters = false,
      fixed = false,
      sx = {},
      className = '',
      ...rest
    },
    ref
  ) => {
    const classNames = [
      styles.arkContainer,
      maxWidth && styles[`arkContainer--maxWidth-${maxWidth}`],
      disableGutters && styles[`arkContainer--disableGutters`],
      fixed && styles[`arkContainer--fixed`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div ref={ref} className={classNames} style={sx} {...rest}>
        {children}
      </div>
    );
  }
);

Container.displayName = 'Container';
