import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { Roles } from 'utils/types/User';
import { mockup_discovery } from 'root/mockup/discovery';
import routes from 'root/router/routes';
import useInput from 'hooks/useInput';
import usePopup from 'hooks/usePopup';
import DiscoveryCard from 'components/@pages/discovery/elements/DiscoveryCard';
import DiscoveryFilter from 'components/@pages/discovery/elements/DiscoveryFilter';
import DiscoverySelect from 'components/@pages/discovery/elements/DiscoverySelect';
import {
  filterValues,
  getDefaultDiscoveryFilter,
  getSortList,
} from 'components/@pages/discovery/utils/filters';
import {
  DiscoveryFilterType,
  DiscoverySortType,
} from 'components/@pages/discovery/utils/types';
import Filter from 'components/@popups/components/elements/Filter';
import Header from 'components/Header/Header';
import Back from 'ui/@buttons/Back/Back';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import Magnifier from 'ui/SVG/Magnifier';
import SettingsIcon from 'ui/SVG/SettingsIcon';
import UserSkill from 'ui/UserSkill/UserSkill';
import styles from 'styles/pages/discovery.module.scss';

const Discovery: React.FC = () => {
  const [role, setRole] = useState<Roles>(Roles.CONTRIBUTOR); // Remove
  const [sort, setSort] = useState<DiscoverySortType>(
    getSortList(role === Roles.ADMIN)[0]
  );
  const [rangeBounty, setRangeBounty] = useState({ min: 0, max: 0 });
  const [filter, setFilter] = useState<DiscoveryFilterType>(getDefaultDiscoveryFilter());
  const [search, setSearch] = useInput('');
  const filterPopup = usePopup();

  const items = useMemo(() => {
    return filterValues(mockup_discovery, filter).sort((a, b) => {
      return (+a[sort.type] - +b[sort.type]) * sort.sign;
    });
  }, [filter, sort]);

  const handleClearFilter = () => {
    setFilter({ ...getDefaultDiscoveryFilter(), bounty: rangeBounty });
  };

  console.log(filter);

  useEffect(() => {
    let minBounty = items[0].bounty_earned;
    let maxBounty = items[0].bounty_earned;

    for (let { bounty_earned } of items) {
      if (bounty_earned < minBounty) {
        minBounty = bounty_earned;
      }
      if (bounty_earned > maxBounty) {
        maxBounty = bounty_earned;
      }
    }

    const bounty = {
      min: minBounty,
      max: maxBounty,
    };

    setFilter((prev) => ({ ...prev, bounty }));
    setRangeBounty(bounty);
  }, []);

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx('container', styles.container)}>
        <RouteHeader
          title={
            role === Roles.ADMIN
              ? 'Discover DAO'
              : role === Roles.CAPTAIN
              ? 'Discover Captains'
              : 'Discover Contributors'
          }
          className={styles.header}
        >
          <Back to={routes.dashboard} className={styles.back} title="Back To Dashboard" />
        </RouteHeader>
        <div className={styles.panel}>
          <div className={styles.panelLeft}>
            <Input
              placeholder="Search..."
              className={styles.search}
              value={search}
              onChange={setSearch}
              icon={<Magnifier className={styles.searchIcon} />}
            />
            <Button
              color="orange"
              className={styles.filterBtn}
              onClick={filterPopup.open}
            >
              <SettingsIcon />
              <span>Filter</span>
            </Button>
          </div>
          <div className={styles.panelRight}>
            <p className={styles.subtitle}>Sort by</p>
            <DiscoverySelect
              active={sort}
              items={getSortList(role === Roles.ADMIN).filter(
                (r) => r.name !== sort.name
              )}
              handleChange={(item: DiscoverySortType) => setSort(item)}
            />
          </div>
        </div>
        {/* {filter.skills.length > 0 && (
          <div className={styles.filter}>
            <ul className={styles.filterSkills}>
              {filter.skills.map((skill) => (
                <UserSkill
                  className={styles.filterSkillsItem}
                  skill={skill}
                  key={skill.id}
                />
              ))}
            </ul>
            <button className={styles.filterClearBtn} onClick={handleClearFilter}>
              <span>Clear All</span>
            </button>
          </div>
        )} */}
        <div className={styles.body}>
          <ul className={styles.list}>
            {items.map((item) => (
              <DiscoveryCard
                type={role === Roles.ADMIN ? 'dao' : 'profile'}
                data={item}
                key={item.id}
              />
            ))}
          </ul>
        </div>
      </div>
      <Filter active={filterPopup.active} onClose={filterPopup.close}>
        <DiscoveryFilter
          active={filterPopup.active}
          role={role}
          filter={filter}
          setFilter={setFilter}
          clearFilter={handleClearFilter}
          onClose={filterPopup.close}
          meta={{ rangeBounty }}
        />
      </Filter>
    </div>
  );
};

export default Discovery;
