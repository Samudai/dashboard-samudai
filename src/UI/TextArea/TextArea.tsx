import { TextareaHTMLAttributes, useEffect } from 'react';
import React from 'react';
import clsx from 'clsx';
import { useResize } from 'hooks/useResize';
import './TextArea.scss';

type TextAreaType = TextareaHTMLAttributes<HTMLTextAreaElement>;

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaType>(
  ({ className, ...props }, ref) => {
    const { elementRef } = useResize<HTMLTextAreaElement>();

    useEffect(() => {
      if (ref && typeof ref === 'object') {
        ref.current = elementRef.current;
      }
      const textarea = elementRef.current;
      if (textarea) {
        textarea.style.height = '';
        console.log(textarea.scrollHeight)
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    });

    return (
      <textarea
        ref={elementRef}
        className={clsx('textarea', className)}
        {...props}
      ></textarea>
    );
  }
);

export default TextArea;
