import { TextareaHTMLAttributes, useEffect } from 'react';
import React from 'react';
import clsx from 'clsx';
import usePopup from 'hooks/usePopup';
import { useResize } from 'hooks/useResize';
import ShowText from 'components/@pages/dashboard/popups/ShowText/ShowText';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import './TextArea.scss';


type TextAreaType = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  cancelAutoHeight?: boolean;
  showText?: any;
};

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaType>(
  ({ className, showText, cancelAutoHeight, ...props }, ref) => {
    const { elementRef } = useResize<HTMLTextAreaElement>();

    useEffect(() => {
      if (ref && typeof ref === 'object') {
        ref.current = elementRef.current;
      }
      if (cancelAutoHeight) return;
      const textarea = elementRef.current;
      if (textarea) {
        textarea.style.height = '';
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    });

    return (
      <>
        <textarea ref={elementRef} className={clsx('textarea', className)} {...props}>
          Read More
        </textarea>
      </>
    );
  }
);

export default TextArea;