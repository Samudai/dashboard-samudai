import React from 'react';
import { useRef } from 'react';
import clsx from 'clsx';
import styles from './FileInput.module.scss';

interface FileInputProps {
  children?: React.ReactNode;
  className?: string;
  name?: string;
  multiple?: boolean;
  accept?: HTMLInputElement['accept'];
  onChange?: (file: File) => void;
}

const FileInput: React.FC<FileInputProps> = ({
  className,
  name,
  multiple,
  children,
  accept,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      if (onChange) {
        onChange(e.target.files[0]);
      }
    }
  };

  return (
    <div className={clsx(styles.root, className)} onClick={handleClick}>
      <input
        ref={inputRef}
        name={name || 'file'}
        type="file"
        id="file-input-id"
        className={styles.input}
        multiple={multiple}
        onChange={handleChange}
        accept={accept}
      />
      {children}
    </div>
  );
};

export default FileInput;
