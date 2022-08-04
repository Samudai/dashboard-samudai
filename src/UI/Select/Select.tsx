import { useEffect } from 'react';
import React from 'react';
import { useRef } from 'react';
import clsx from 'clsx';
import { useResize } from 'hooks/useResize';
import Item from './SelectItem';
import './Select.scss';

interface SelectProps {
  className?: string;
  maxShow?: number;
  active: boolean;
  children: React.ReactNode;
  onClickOut?: () => void;
}

const Select: React.FC<SelectProps> = ({
  className,
  maxShow,
  active,
  children,
  onClickOut,
}) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const { elementRef } = useResize<HTMLUListElement>();
  const childrenCountEls = React.Children.toArray(children).length;

  const onClickOutsideSelect = (e: MouseEvent) => {
    const selectEl = selectRef.current;
    if (selectEl && onClickOut && !e.composedPath().includes(selectEl)) {
      onClickOut();
    }
  };

  useEffect(() => {
    const list = elementRef.current;
    if (maxShow && list) {
      const countShowEls =
        childrenCountEls / Math.min(childrenCountEls, maxShow);
      list.style.height = '';
      list.style.height = list.scrollHeight / countShowEls + 'px';
    }
  }, [className, maxShow, active, childrenCountEls]);

  useEffect(() => {
    if (onClickOut && selectRef.current) {
      window.addEventListener("click", onClickOutsideSelect, true);
      return () => window.removeEventListener("click", onClickOutsideSelect, true);
    }
  });

  return active ? (
    <div className={clsx('ui-select', className)} ref={selectRef}>
      <ul className="ui-select__list" ref={elementRef}>
        {children}
      </ul>
    </div>
  ) : null;
};

export default Object.assign(Select, { Item });
