import React, { useEffect, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';
import clsx from 'clsx';
import { useResize } from 'hooks/useResize';
import Item from './SelectItem';
import './SelectList.scss';

interface SelectListProps {
  className?: string;
  maxShow?: number;
  beforeEnd?: JSX.Element;
  active?: boolean;
  children: React.ReactNode;
  closeClickItem?: boolean;
  onClickOutside?: (e: MouseEvent) => void;
  onCloseList?: () => void;
}

type onClickItemType = (e: React.MouseEvent<HTMLLIElement>) => void;

const SelectList: React.FC<SelectListProps> = ({
  className,
  maxShow,
  active,
  beforeEnd,
  children,
  onClickOutside,
  closeClickItem,
  onCloseList,
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const { elementRef } = useResize<HTMLUListElement>();
  const childrenCountEls = React.Children.toArray(children).length;

  const handleClickOutside = (e: MouseEvent) => {
    const selectEl = listRef.current;
    if (selectEl && onClickOutside && !e.composedPath().includes(selectEl)) {
      onClickOutside(e);
    }
  };

  const handleClickButton = (handler?: onClickItemType) => {
    return (e: React.MouseEvent<HTMLLIElement>) => {
      if (handler) handler(e);
      if (closeClickItem && onCloseList) onCloseList();
    };
  };

  useEffect(() => {
    const list = elementRef.current;
    if (maxShow && list) {
      const countShowEls = childrenCountEls / Math.min(childrenCountEls, maxShow);
      list.style.height = '';
      list.style.height = list.scrollHeight / countShowEls + 'px';
    }
  }, [className, maxShow, active, childrenCountEls]);

  useEffect(() => {
    if (active && onClickOutside && listRef.current) {
      document.addEventListener('click', handleClickOutside, true);
      return () => document.removeEventListener('click', handleClickOutside, true);
    }
  });

  const items = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return null;
    if (child.type === Item)
      return React.cloneElement(child, {
        onClick: handleClickButton(child.props.onClick),
      });
    return null;
  });

  return (
    <CSSTransition
      in={active}
      timeout={150}
      classNames={'ui-select-list'}
      unmountOnExit
      mountOnEnter
    >
      <div className={clsx('ui-select-list', className)} ref={listRef}>
        <ul className="ui-select-list__list" ref={elementRef}>
          {items}
        </ul>
        {beforeEnd}
      </div>
    </CSSTransition>
  );
};

export default SelectList;
