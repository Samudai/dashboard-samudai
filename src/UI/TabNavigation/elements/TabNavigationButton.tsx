import clsx from 'clsx';
import { ContentSizeType } from 'hooks/useResize/useResize';
import { useEffect, useRef } from 'react';
import { TabBackground } from '../types';

interface TabNavigationButtonProps {
  title: string;
  active: boolean;
  contentSize: ContentSizeType;
  onClick: (tab: string) => void;
  onSetBackgroundWidth: (styles: TabBackground) => void;
}

const TabNavigationButton: React.FC<TabNavigationButtonProps> = ({
  title,
  active,
  contentSize,
  onClick,
  onSetBackgroundWidth
}) => {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    let button = ref.current;
    if(active && button) {
      const width = button.offsetWidth + "px";
      const left = button.offsetLeft + "px";
      onSetBackgroundWidth({
        width, 
        left
      })
    }
  }, [active, contentSize]);

  return (
    <li
      ref={ref}
      className={clsx('tab-nav-btn', { active })}
      onClick={() => onClick(title)}
    >
      {title}
    </li>
  );
};

export default TabNavigationButton;
