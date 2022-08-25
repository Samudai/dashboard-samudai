import React from 'react';
import clsx from 'clsx';
import './Input.scss';

interface InputProps {
  value: string;
  title?: string;
  className?: string;
  inputProps?: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
  icon?: JSX.Element;
  controls?: JSX.Element;
  inputRef?: React.RefObject<HTMLInputElement>;
}

const Input = React.forwardRef<HTMLDivElement, InputProps>(
  ({ title, value, className, inputProps, icon, controls, inputRef }, ref) => {
    return (
      <div ref={ref} className={clsx('ui-input', className)}>
        {title && (
          <h5 className="ui-input__title" data-role="title">
            {title}
          </h5>
        )}
        <div className="ui-input__field" data-role="field">
          {icon}
          <input
            ref={inputRef}
            type="text"
            value={value}
            className="ui-input__input"
            data-role="input"
            {...inputProps}
          />
          {controls}
        </div>
      </div>
    );
  }
);

export default Input;
