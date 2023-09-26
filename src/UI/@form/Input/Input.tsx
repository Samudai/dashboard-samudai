import React from 'react';
import clsx from 'clsx';
import './Input.scss';

type InputType = React.InputHTMLAttributes<HTMLInputElement>;

interface InputProps {
    title?: string;
    className?: string;
    value?: InputType['value'];
    icon?: JSX.Element;
    controls?: JSX.Element;
    inputRef?: React.RefObject<HTMLInputElement>;
    name?: InputType['name'];
    placeholder?: InputType['placeholder'];
    autoComplete?: InputType['autoComplete'];
    disabled?: InputType['disabled'];
    onClick?: InputType['onClick'];
    onInput?: InputType['onInput'];
    onChange?: InputType['onChange'];
    onFocus?: InputType['onFocus'];
    onBlur?: InputType['onBlur'];
    onKeyDown?: InputType['onKeyDown'];
    pattern?: InputType['pattern'];
    error?: string | false;
    inputHeight?: string;
    autoFocus?: InputType['autoFocus'];
}

const Input = React.forwardRef<HTMLDivElement, InputProps>(
    (
        {
            title,
            value,
            className,
            icon,
            controls,
            inputRef,
            inputHeight,
            error,
            placeholder,
            ...props
        },
        ref
    ) => {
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
                        placeholder={placeholder}
                        data-role="input"
                        style={{ minHeight: inputHeight ? inputHeight : '' }}
                        {...props}
                    />
                    {controls}
                </div>
                {error && (
                    <p className="ui-input__error" data-role="error">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
