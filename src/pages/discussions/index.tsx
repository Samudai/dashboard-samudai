import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import clsx from 'clsx';
import { mockup_discussions } from 'root/mockup/dicussions';
import usePopup from 'hooks/usePopup';
import DiscussionsCreate from 'components/@popups/DiscussionsCreate/DiscussionsCreate';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsIcon from 'ui/SVG/SettingsIcon';
import ChartIcons from 'ui/SVG/chart';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import { DiscussionType, IDiscussion } from 'utils/types/Discussions';
import styles from 'styles/pages/discussions.module.scss';

const Discussions: React.FC = () => {
  const [items, setItems] = useState<IDiscussion[]>([]);
  const [filter, setFilter] = useState<DiscussionType[]>(Object.values(DiscussionType));
  const createPopup = usePopup();
  const [isActiveDropdown, setActiveDropdown] = useState(false);

  const toggleFilter = (type: DiscussionType) => {
    if (filter.includes(type)) {
      setFilter(filter.filter((t) => t !== type));
    } else {
      setFilter([...filter, type]);
    }
  };

  useEffect(() => {
    if (!isActiveDropdown) {
      setItems(mockup_discussions.filter((d) => filter.includes(d.type)));
    }
  }, [isActiveDropdown, filter]);

  useEffect(() => {
    setItems(mockup_discussions);
  }, []);

  return (
    <div className={styles.root}>
      <Header title="DAO Name" />
      <div className={clsx('container', styles.container)}>
        <RouteHeader className={styles.head} title="Dicussions">
          <div className={styles.headPosts}>
            <ChartIcons.Increase />
            <span>{items.length} Posts</span>
          </div>
          <SettingsDropdown
            className={styles.filter}
            onToggle={setActiveDropdown}
            button={
              <div className={styles.filterBtn}>
                <SettingsIcon />
                <span>Filter</span>
              </div>
            }
          >
            {Object.values(DiscussionType).map((type) => {
              const active = filter.includes(type);
              return (
                <SettingsDropdown.Item
                  className={clsx(styles.filterItem, active && styles.filterItemActive)}
                  onClick={toggleFilter.bind(null, type)}
                  key={type}
                >
                  <Checkbox active={active} className={styles.filterCheckbox} />
                  <p className={styles.filterName}>{type}</p>
                </SettingsDropdown.Item>
              );
            })}
          </SettingsDropdown>
          <Button className={styles.headBtn} onClick={createPopup.open}>
            <PlusIcon />
            <span>Create New</span>
          </Button>
        </RouteHeader>
        <div className={styles.content}>
          <Outlet context={items} />
        </div>
      </div>
      <PopupBox active={createPopup.active} onClose={createPopup.close}>
        <DiscussionsCreate onClose={createPopup.close} />
      </PopupBox>
    </div>
  );
};

export default Discussions;
