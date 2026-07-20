import React from 'react';
import { CheckCircle } from './icons';

interface ToastProps {
  message: string;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <div className="toast-message glass">
      <CheckCircle size={18} style={{ color: 'var(--accent)', marginRight: '10px' }} />
      <span>{message}</span>
    </div>
  );
};
