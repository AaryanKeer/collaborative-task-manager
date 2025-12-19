import React from "react";
import "./Input.css";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, required, ...props }, ref) => {
    return (
      <div className="input-wrapper">
        <label className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>

        <input
          ref={ref}
          className={`input-field ${error ? "input-error" : ""}`}
          {...props}
        />

        {error && <p className="error-text">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
