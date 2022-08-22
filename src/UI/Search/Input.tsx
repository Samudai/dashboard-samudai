import clsx from 'clsx';
import React from 'react';
import './Input.scss';

interface InputProps {
  value: string;
  title?: string;
  className?: string;
  inputProps?: React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
  icon?: JSX.Element;
  controls?: JSX.Element;
}

const Input = React.forwardRef<HTMLDivElement, InputProps>(({
  title,
  value,
  className,
  inputProps,
  icon,
  controls,
}, ref) => {
  return (
    <div ref={ref} className={clsx('ui-input', className)}>
      {title && <h5 className="ui-input__title">{title}</h5>}
      <div className="ui-input__field">
        {icon}
        <input
          type="text"
          {...inputProps}
          value={value}
          className="ui-input__input"
        />
        {controls}
      </div>
    </div>
  );
});

export default Input;
