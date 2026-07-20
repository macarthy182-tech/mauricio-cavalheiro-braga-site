import React, { useId } from 'react';
import './styles.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const id = useId();
    const inputClass = `form-input ${error ? 'form-input-error' : ''} ${className}`.trim();

    return (
      <div className="form-group">
        <label htmlFor={id} className="form-label">
          {label}
        </label>
        <input
          id={id}
          ref={ref}
          className={inputClass}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        {error && (
          <span id={`${id}-error`} className="form-error-msg">
            {error}
          </span>
        )}
      </div>
    );
  }
);

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const id = useId();
    const textareaClass = `form-textarea ${error ? 'form-input-error' : ''} ${className}`.trim();

    return (
      <div className="form-group">
        <label htmlFor={id} className="form-label">
          {label}
        </label>
        <textarea
          id={id}
          ref={ref}
          className={textareaClass}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        {error && (
          <span id={`${id}-error`} className="form-error-msg">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
TextArea.displayName = 'TextArea';
export default Input;
