import { useState } from 'react';
import TabNavigationButton from './elements/TabNavigationButton';
import { TabBackground, TabNavigationProps } from './types';
import './TabNavigation.scss';
import { useResize } from 'hooks/useResize';

const TabNavigation: React.FC<TabNavigationProps> = ({
  value,
  data,
  onChange
}) => {
  const [styles, setStyles] = useState<TabBackground>({ width: 0, left: 0 });
  const { contentSize, elementRef } = useResize<HTMLUListElement>();

  const onClick = (tab: string) => {
    onChange(tab);
  };

  const onSetBackgroundWidth = (styles: TabBackground) => {
    setStyles(styles);
  };

  return (
    <nav className="tab-nav">
      <ul className="tab-nav__list" ref={elementRef}>
        <li className="tab-nav__background" style={styles}></li>
        {data.map((name) => (
          <TabNavigationButton
            title={name}
            key={name}
            active={name === value}
            onClick={onClick}
            onSetBackgroundWidth={onSetBackgroundWidth}
            contentSize={contentSize}
          />
        ))}
      </ul>
    </nav>
  );
};

export default TabNavigation;
