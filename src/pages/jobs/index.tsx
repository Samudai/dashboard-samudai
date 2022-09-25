import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { JobFilter as FilterType, Opportunity } from 'utils/types/Jobs';
import { mockup_jobs } from 'root/mockup/jobs';
import usePopup from 'hooks/usePopup';
import JobFilter from 'components/@pages/jobs/JobFilter';
import JobItem from 'components/@pages/jobs/JobItem';
import { getJobDefaultFilter } from 'components/@pages/jobs/utils/defaultFilter';
import { getRangeBounty } from 'components/@pages/jobs/utils/getBountyRange';
import { getFilterList } from 'components/@pages/jobs/utils/getFilterList';
import Filter from 'components/@popups/components/elements/Filter';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import ArchiveIcon from 'ui/SVG/ArchiveIcon';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsIcon from 'ui/SVG/SettingsIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from 'styles/pages/jobs.module.scss';
import JobHead from 'components/@pages/jobs/partials/JobHead';
import JobControls from 'components/@pages/jobs/partials/JobControls';

enum Tabs {
  Project = 'Project',
  Task = 'Task',
  Bounty = 'Bounty',
}

const Jobs: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tabs>(Tabs.Project);
  const [list, setList] = useState<Opportunity[]>([]);
  const [search, setSearch] = useState('');
  const [data, setData] = useState({
    filter: getJobDefaultFilter(),
    bounty: { min: 1, max: 2 },
  });
  const filterPopup = usePopup();
  const savedPopup = usePopup();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleChangeFilter = (filter: FilterType) => {
    setData({ ...data, filter });
  };

  const handleClearFilter = () => {
    setData({ ...data, filter: { ...getJobDefaultFilter(), bounty: data.bounty } });
    filterPopup.close();
  };

  useEffect(() => {
    const list =
      currentTab !== Tabs.Bounty
        ? mockup_jobs.filter((j) => j.type.includes(currentTab))
        : [];

    const bounty = getRangeBounty(list);

    setList(list);
    setSearch('');

    setData({
      filter: { ...getJobDefaultFilter(), bounty },
      bounty,
    });
  }, [currentTab]);

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx('container', styles.container)}>
        <h1 className={styles.title}>Jobs</h1>
        <JobHead 
          tabs={Object.values(Tabs)}
          tabActive={currentTab}
          changeTab={(tab: string) => setCurrentTab(tab as Tabs)}
        />
        <JobControls 
          search={search}
          onSearch={handleSearch}
          onFilter={filterPopup.open}
          onSaved={savedPopup.open}
        />
        {/* Skills & Tags */}
        {/* List */}
        <ul className={styles.jobs}>
          <JobItem placeholder />
          {getFilterList(list, data.filter).map((item) => (
            <JobItem
              title={item.title}
              tags={item.tags}
              payoutCurrency={item.payout_currency}
              payoutAmount={item.payout_amount}
              openTo={item.open_to}
              minPeople={item.req_people_count}
              department={item.department}
              key={item.job_id}
            />
          ))}
        </ul>
      </div>
      {/* Popups */}
      <Filter active={filterPopup.active} onClose={filterPopup.close}>
        <JobFilter
          data={data}
          setData={handleChangeFilter}
          active={filterPopup.active}
          clearFilter={handleClearFilter}
        />
      </Filter>
    </div>
  );
};

export default Jobs;
