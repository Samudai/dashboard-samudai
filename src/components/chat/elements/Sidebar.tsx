import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Magnifier from 'ui/SVG/Magnifier';
import Search from 'ui/@form/Input/Input';
import Item from './Item';
import styles from '../styles/Sidebar.module.scss';

interface SidebarProps {
  title: string;
  controls?: JSX.Element;
  children?: React.ReactNode;
  className?: string;
  searchProps?: {
    value: string;
    placeholder?: string;
    disabled?: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  };
}

const Sidebar: React.FC<SidebarProps> = ({
  title,
  children,
  controls,
  searchProps,
  className,
}) => {
  const [overflowList, setOverflowList] = useState<boolean>(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) {
      setOverflowList(list.scrollHeight > list.offsetHeight);
    }
  });

  return (
    <div className={clsx(styles.root, className)}>
      <header className={styles.head}>
        <h3 className={styles.headTitle}>{title}</h3>
        {controls}
      </header>
      {searchProps && (
        <Search
          value={searchProps.value}
          inputProps={searchProps}
          className={styles.input}
          icon={<Magnifier />}
        />
      )}
      <div className={styles.body}>
        <ul
          ref={listRef}
          className={clsx(
            styles.list,
            overflowList && styles.listpadding,
            'orange-scrollbar'
          )}
        >
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              if (child.type === Item) {
                return child;
              }
            }
            return null;
          })}
        </ul>
      </div>
    </div>
  );
};

export default Object.assign(Sidebar, { Item });
