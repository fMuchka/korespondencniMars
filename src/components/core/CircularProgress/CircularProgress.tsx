import React from 'react';
import styles from './CircularProgress.module.css';

export interface CircularProgressProps {
  size?: number | string;
  thickness?: number;
  value?: number;
  variant?: 'determinate' | 'indeterminate';
  color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | 'inherit';
  className?: string;
  sx?: React.CSSProperties;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  size = 40,
  thickness = 3.6,
  value = 0,
  variant = 'indeterminate',
  color = 'primary',
  className,
  sx,
}) => {
  const circumference = 2 * Math.PI * ((44 - thickness) / 2);
  const strokeDasharray = circumference.toFixed(3);
  const strokeDashoffset =
    variant === 'determinate'
      ? `${(((100 - value) / 100) * circumference).toFixed(3)}px`
      : undefined;

  const rootStyle: React.CSSProperties = {
    width: size,
    height: size,
    ...sx,
  };

  const svgStyle: React.CSSProperties = {
    display: 'block',
  };

  const circleStyle: React.CSSProperties = {
    strokeDasharray,
    strokeDashoffset,
  };

  return (
    <div
      className={`${styles.circularProgress} ${styles[`circularProgress--${color}`]} ${styles[`circularProgress--${variant}`]} ${
        className || ''
      }`}
      style={rootStyle}
      role="progressbar"
      aria-valuenow={variant === 'determinate' ? value : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg className={styles.circularProgress__svg} viewBox="22 22 44 44" style={svgStyle}>
        <circle
          className={styles.circularProgress__circle}
          cx="44"
          cy="44"
          r={(44 - thickness) / 2}
          fill="none"
          strokeWidth={thickness}
          style={circleStyle}
        />
      </svg>
    </div>
  );
};
