import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import './TextOverflow.scss';

type TextOverflowProps = React.HTMLAttributes<HTMLParagraphElement> & {
  trigger?: number | string;
};

const TextOverflow: React.FC<TextOverflowProps> = ({
  children,
  className,
  trigger,
  ...props
}) => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = paragraphRef.current;
    if (!element) return;
    element.style.maxWidth = '';
    element.style.fontSize = '0px';
    element.style.maxWidth = element.offsetWidth + 'px';
    element.style.fontSize = '';
  });

  return (
    <div className={clsx('ui-text-overflow', className)}>
      <p ref={paragraphRef} {...props} className="ui-text-overflow-text">
        {children}
      </p>
      <p className="ui-text-overflow-full">
        {children}
      </p>
    </div>
  );
};

export default TextOverflow;
