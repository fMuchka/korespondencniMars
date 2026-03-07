import React from 'react';
import { Dialog as ArkDialog } from '@ark-ui/react/dialog';
import { X } from 'lucide-react';
import styles from './Dialog.module.css';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  className?: string;
}

export interface DialogTitleProps {
  children: React.ReactNode;
  className?: string;
}

export interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
  dividers?: boolean;
}

export interface DialogActionsProps {
  children: React.ReactNode;
  className?: string;
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  onClose,
  children,
  maxWidth = 'sm',
  fullWidth = false,
  className,
}) => {
  return (
    <ArkDialog.Root open={open} onOpenChange={(details) => !details.open && onClose()}>
      <ArkDialog.Backdrop className={styles.dialog__backdrop} />
      <ArkDialog.Positioner className={styles.dialog__positioner}>
        <ArkDialog.Content
          className={`${styles.dialog__content} ${styles[`dialog__content--${maxWidth}`]} ${
            fullWidth ? styles[`dialog__content--fullWidth`] : ''
          } ${className || ''}`}
        >
          <ArkDialog.CloseTrigger className={styles.dialog__close} aria-label="Close dialog">
            <X size={20} />
          </ArkDialog.CloseTrigger>
          {children}
        </ArkDialog.Content>
      </ArkDialog.Positioner>
    </ArkDialog.Root>
  );
};

export const DialogTitle: React.FC<DialogTitleProps> = ({ children, className }) => {
  return (
    <ArkDialog.Title className={`${styles.dialog__title} ${className || ''}`}>
      {children}
    </ArkDialog.Title>
  );
};

export const DialogContent: React.FC<DialogContentProps> = ({
  children,
  className,
  dividers = false,
}) => {
  return (
    <div
      className={`${styles.dialog__body} ${dividers ? styles[`dialog__body--dividers`] : ''} ${className || ''}`}
    >
      {children}
    </div>
  );
};

export const DialogActions: React.FC<DialogActionsProps> = ({ children, className }) => {
  return <div className={`${styles.dialog__actions} ${className || ''}`}>{children}</div>;
};
