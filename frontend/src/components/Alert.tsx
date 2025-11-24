import React from 'react';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

type AlertVariant = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
  variant: AlertVariant;
  title?: string;
  message: string | React.ReactNode;
  onClose?: () => void;
  className?: string;
}

const variantConfig: Record<
  AlertVariant,
  {
    icon: React.ComponentType<{ className?: string }>;
    containerClass: string;
    iconClass: string;
    titleClass: string;
    messageClass: string;
  }
> = {
  success: {
    icon: CheckCircleIcon,
    containerClass: 'bg-green-50 border-green-200',
    iconClass: 'text-green-600',
    titleClass: 'text-green-900',
    messageClass: 'text-green-700',
  },
  error: {
    icon: XCircleIcon,
    containerClass: 'bg-red-50 border-red-200',
    iconClass: 'text-red-600',
    titleClass: 'text-red-900',
    messageClass: 'text-red-700',
  },
  warning: {
    icon: ExclamationTriangleIcon,
    containerClass: 'bg-yellow-50 border-yellow-200',
    iconClass: 'text-yellow-600',
    titleClass: 'text-yellow-900',
    messageClass: 'text-yellow-700',
  },
  info: {
    icon: InformationCircleIcon,
    containerClass: 'bg-blue-50 border-blue-200',
    iconClass: 'text-blue-600',
    titleClass: 'text-blue-900',
    messageClass: 'text-blue-700',
  },
};

export const Alert: React.FC<AlertProps> = ({
  variant,
  title,
  message,
  onClose,
  className = '',
}) => {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <div
      className={`
        rounded-lg border p-4
        ${config.containerClass}
        ${className}
      `}
      role="alert"
    >
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${config.iconClass}`} aria-hidden="true" />
        </div>
        <div className="ml-3 flex-1">
          {title && (
            <h3 className={`text-sm font-semibold ${config.titleClass} mb-1`}>
              {title}
            </h3>
          )}
          <div className={`text-sm ${config.messageClass}`}>
            {message}
          </div>
        </div>
        {onClose && (
          <div className="ml-auto pl-3">
            <button
              type="button"
              onClick={onClose}
              className={`
                inline-flex rounded-md p-1.5
                focus:outline-none focus:ring-2 focus:ring-offset-2
                ${config.iconClass}
                hover:bg-white hover:bg-opacity-50
              `}
              aria-label="Dismiss"
            >
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};