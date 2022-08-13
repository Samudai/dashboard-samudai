import { useEffect } from 'react';
import React from 'react';
import { useRef } from 'react';
import clsx from 'clsx';
import { useResize } from 'hooks/useResize';
import Item from './SelectBodyItem';
import './SelectBody.scss';

interface SelectProps {
  className?: string;
  maxShow?: number;
  beforeEnd?: JSX.Element;
  active: boolean;
  children: React.ReactNode;
  onClickOut?: (e: MouseEvent) => void;
}

const SelectBody: React.FC<SelectProps> = ({
  className,
  maxShow,
  active,
  beforeEnd,
  children,
  onClickOut,
}) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const { elementRef } = useResize<HTMLUListElement>();
  const childrenCountEls = React.Children.toArray(children).length;

  const onClickOutsideSelect = (e: MouseEvent) => {
    const selectEl = selectRef.current;
    if (selectEl && onClickOut && !e.composedPath().includes(selectEl)) {
      onClickOut(e);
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
      document.addEventListener("click", onClickOutsideSelect, true);
      return () => document.removeEventListener("click", onClickOutsideSelect, true);
    }
  });

  return active ? (
    <div className={clsx('ui-select-body', className)} ref={selectRef}>
      <ul className="ui-select-body__list" ref={elementRef}>
        {children}
      </ul>
      {beforeEnd}
    </div>
  ) : null;
};

export default Object.assign(SelectBody, { Item });
