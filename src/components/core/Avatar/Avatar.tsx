import React, { forwardRef, useState } from 'react';
import styles from './Avatar.module.css';

export interface AvatarProps {
  src?: string;
  alt?: string;
  children?: React.ReactNode;
  variant?: 'circular' | 'rounded' | 'square' | 'hexagonal';
  sx?: React.CSSProperties;
  className?: string;
  sizes?: string;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt = '', children, variant = 'circular', sx, className, sizes }, ref) => {
    const [hasError, setHasError] = useState(false);

    const handleError = () => {
      setHasError(true);
    };

    return (
      <div
        ref={ref}
        className={`${styles.avatar} ${styles[`avatar--${variant}`]} ${className || ''}`}
        style={sx}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={alt}
            className={styles.avatar__img}
            onError={handleError}
            sizes={sizes}
          />
        ) : children ? (
          children
        ) : (
          <svg className={styles.avatar__fallback} viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
