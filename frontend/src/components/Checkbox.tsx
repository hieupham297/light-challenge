import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, className = '', ...props }, ref) => {
    const checkboxId = props.id || `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}`;

    return (
      <div className="relative flex items-start">
        <div className="flex h-6 items-center">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className={`
              h-4 w-4 rounded border-gray-300 text-indigo-600 
              focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2
              transition-colors cursor-pointer
              disabled:cursor-not-allowed disabled:opacity-50
              ${className}
            `}
            {...props}
          />
        </div>
        <div className="ml-3 text-sm leading-6">
          <label
            htmlFor={checkboxId}
            className="font-medium text-gray-700 cursor-pointer select-none"
          >
            {label}
          </label>
          {description && (
            <p className="text-gray-500 mt-0.5">{description}</p>
          )}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';