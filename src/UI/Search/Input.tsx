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
}

const Input = React.forwardRef<HTMLDivElement, InputProps>(
  ({ title, value, className, inputProps, icon, controls }, ref) => {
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
