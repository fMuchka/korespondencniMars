import React, { forwardRef } from 'react';
import styles from './Grid.module.css';

export interface GridProps {
  container?: boolean;
  item?: boolean;
  spacing?: number;
  xs?: number | 'auto' | boolean;
  sm?: number | 'auto' | boolean;
  md?: number | 'auto' | boolean;
  lg?: number | 'auto' | boolean;
  xl?: number | 'auto' | boolean;
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justifyContent?:
    | 'flex-start'
    | 'center'
    | 'flex-end'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  children: React.ReactNode;
  className?: string;
  sx?: React.CSSProperties;
}

export const Grid = forwardRef<HTMLDivElement, GridProps>(
  (
    {
      container = false,
      item = false,
      spacing = 0,
      xs,
      sm,
      md,
      lg,
      xl,
      direction = 'row',
      justifyContent,
      alignItems,
      wrap = 'wrap',
      children,
      className,
      sx,
    },
    ref
  ) => {
    const classes = ['grid'];
    classes.push(styles.grid);

    if (container) {
      classes.push(styles['grid--container']);
      if (spacing > 0) {
        classes.push(styles[`grid--spacing-${spacing}`]);
      }
    }

    if (item) {
      classes.push(styles['grid--item']);
      if (xs !== undefined) {
        classes.push(
          typeof xs === 'number'
            ? styles[`grid--xs-${xs}`]
            : xs === 'auto'
              ? styles['grid--xs-auto']
              : styles['grid--xs']
        );
      }
      if (sm !== undefined) {
        classes.push(
          typeof sm === 'number'
            ? styles[`grid--sm-${sm}`]
            : sm === 'auto'
              ? styles['grid--sm-auto']
              : styles['grid--sm']
        );
      }
      if (md !== undefined) {
        classes.push(
          typeof md === 'number'
            ? styles[`grid--md-${md}`]
            : md === 'auto'
              ? styles['grid--md-auto']
              : styles['grid--md']
        );
      }
      if (lg !== undefined) {
        classes.push(
          typeof lg === 'number'
            ? styles[`grid--lg-${lg}`]
            : lg === 'auto'
              ? styles['grid--lg-auto']
              : styles['grid--lg']
        );
      }
      if (xl !== undefined) {
        classes.push(
          typeof xl === 'number'
            ? styles[`grid--xl-${xl}`]
            : xl === 'auto'
              ? styles['grid--xl-auto']
              : styles['grid--xl']
        );
      }
    }

    const style: React.CSSProperties = {
      ...sx,
    };

    if (container) {
      if (direction) style.flexDirection = direction;
      if (justifyContent) style.justifyContent = justifyContent;
      if (alignItems) style.alignItems = alignItems;
      if (wrap) style.flexWrap = wrap;
    }

    return (
      <div ref={ref} className={`${classes.join(' ')} ${className || ''}`} style={style}>
        {children}
      </div>
    );
  }
);

Grid.displayName = 'Grid';
