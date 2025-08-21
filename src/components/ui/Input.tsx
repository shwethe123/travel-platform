// src/components/ui/Input.tsx
import React from 'react';
import { cn } from '@/lib/utils';

// InputProps interface defines the props that the Input component will accept.
// It extends all the standard HTML input attributes.
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

// We use React.forwardRef to pass the ref down to the actual input element.
// This is useful for form libraries or for focusing the input programmatically.
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, id, ...props }, ref) => {
    return (
      // A container div for the label and input
      <div>
        {/* The label for the input, linked by the 'htmlFor' attribute */}
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
        {/* The actual input element */}
        <input
          id={id}
          type={type}
          // cn() utility is used to merge Tailwind CSS classes
          className={cn(
            'flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm ring-offset-background',
            'file:border-0 file:bg-transparent file:text-sm file:font-medium',
            'placeholder:text-gray-400',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className // Allows passing additional classes from the parent
          )}
          ref={ref} // Forward the ref to the input
          {...props} // Spread any other props (like placeholder, required, etc.)
        />
      </div>
    );
  }
);
// Set a display name for the component, which is useful for debugging.
Input.displayName = 'Input';

// Export the component for use in other files.
export { Input };