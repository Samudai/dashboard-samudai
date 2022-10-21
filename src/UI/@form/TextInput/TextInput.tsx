import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import styles from './TextInput.module.scss';

interface TextInputProps<T> {
  className?: string;
  classNameAll?: string;
  value?: T;
  inputValue?: T;
  onChange?: (value: T) => void;
  onInputChange?: (value: T) => void;
  disabled?: boolean;
}

type TType = string | number;

function TextInput<T extends TType>({
  className,
  value,
  onChange,
  classNameAll,
  disabled,
}: TextInputProps<T>) {
  const [inputValue, setInputValue] = useState<T>((value || '') as T);
  const inputRef = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value as T);
  };

  const handleBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (inputValue !== value) {
      onChange?.(inputValue);
    }
    setActive(false);
  };

  useEffect(() => {
    if (active) {
      setInputValue((value || '') as T);
      inputRef.current?.focus();
    }
  }, [active]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.width = 0 + 'px';
      inputRef.current.style.width = inputRef.current.scrollWidth + 'px';
    }
  });

  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.wrapper} onClick={handleClick}>
        {!active && (
          <p data-role="placeholder" className={clsx(styles.placeholder, classNameAll)}>
            {value}
          </p>
        )}
        {active && (
          <input
            type="text"
            className={clsx(styles.input, classNameAll)}
            ref={inputRef}
            value={inputValue}
            onChange={handleChange}
            onBlur={handleBlur}
            data-role="input"
            disabled={disabled}
          />
        )}
      </div>
    </div>
  );
}

export default TextInput;
