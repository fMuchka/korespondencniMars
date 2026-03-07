import React, { CSSProperties, HTMLAttributes, ReactNode, forwardRef } from 'react';

import styles from './Stack.module.css';

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  spacing?: number | string;
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  divider?: ReactNode;
  sx?: CSSProperties;
}

export const Stack = forwardRef<HTMLDivElement, StackProps>(
  (
    { children, spacing = 2, direction = 'column', divider, sx = {}, className = '', ...rest },
    ref
  ) => {
    const gapValue = typeof spacing === 'number' ? `${spacing * 8}px` : spacing;

    const classNames = [styles.arkStack, className].filter(Boolean).join(' ');

    const divStyle: CSSProperties = {
      display: 'flex',
      flexDirection: direction,
      gap: divider ? undefined : gapValue,
      ...sx,
    };

    if (divider) {
      const childArray = Array.isArray(children) ? children : [children];
      return (
        <div ref={ref} className={classNames} style={divStyle} {...rest}>
          {childArray.map((child, index) => (
            <React.Fragment key={index}>
              {child}
              {index < childArray.length - 1 && divider}
            </React.Fragment>
          ))}
        </div>
      );
    }

    return (
      <div ref={ref} className={classNames} style={divStyle} {...rest}>
        {children}
      </div>
    );
  }
);

Stack.displayName = 'Stack';
