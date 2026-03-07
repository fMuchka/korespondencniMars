import React from 'react';
import { AlertCircle, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import styles from './Alert.module.css';

export type AlertSeverity = 'error' | 'warning' | 'info' | 'success';

export interface AlertProps {
  severity?: AlertSeverity;
  children: React.ReactNode;
  className?: string;
  sx?: React.CSSProperties;
  onClose?: () => void;
}

const iconMap: Record<AlertSeverity, React.ReactNode> = {
  error: <AlertCircle size={22} />,
  warning: <AlertTriangle size={22} />,
  info: <Info size={22} />,
  success: <CheckCircle size={22} />,
};

export const Alert: React.FC<AlertProps> = ({
  severity = 'info',
  children,
  className,
  sx,
  onClose,
}) => {
  return (
    <div
      className={`${styles.alert} ${styles[`alert--${severity}`]} ${className || ''}`}
      style={sx}
      role="alert"
    >
      <div className={styles.alert__icon}>{iconMap[severity]}</div>
      <div className={styles.alert__message}>{children}</div>
      {onClose && (
        <button type="button" className={styles.alert__close} onClick={onClose} aria-label="Close">
          ×
        </button>
      )}
    </div>
  );
};
