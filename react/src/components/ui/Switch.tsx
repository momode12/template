import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label = '', checked, ...props }, ref) => {
    return (
      <label className="flex items-center cursor-pointer">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className="sr-only"
            checked={checked}
            {...props}
          />
          <div
            className={`block w-10 h-6 rounded-full transition-colors ${
              checked ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          />
          <div
            className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${
              checked ? 'transform translate-x-4' : ''
            }`}
          />
        </div>
        {label && <span className="ml-3 text-sm text-gray-700">{label}</span>}
      </label>
    );
  }
);

Switch.displayName = 'Switch';