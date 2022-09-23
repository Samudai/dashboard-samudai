import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { mockup_jobs } from 'root/mockup/jobs';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import ArchiveIcon from 'ui/SVG/ArchiveIcon';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsIcon from 'ui/SVG/SettingsIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from 'styles/pages/jobs.module.scss';
import JobItem from 'components/@pages/jobs/elements/JobItem';

enum Tabs {
  Project = 'Project',
  Task = 'Task',
  Bounty = 'Bounty',
}

const Jobs: React.FC = () => {
  const [search, setSearch] = useState('');
  const [currentTab, setCurrentTab] = useState<Tabs>(Tabs.Project);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    setSearch('');
  }, [currentTab]);

  const list =
    currentTab !== Tabs.Bounty
      ? mockup_jobs.filter((j) => j.type.includes(currentTab))
      : [];

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx('container', styles.container)}>
        <h1 className={styles.title}>Jobs</h1>
        {/* Head */}
        <div className={styles.head}>
          <TabNavigation className={styles.tab}>
            {Object.values(Tabs).map((tab) => (
              <TabNavigation.Button
                className={styles.tabItem}
                active={currentTab === tab}
                onClick={() => setCurrentTab(tab)}
              >
                {tab}
              </TabNavigation.Button>
            ))}
          </TabNavigation>
          <div className={styles.headControls}>
            <Button color="green" className={styles.headViewBtn}>
              <span>View Applicants</span>
            </Button>
            <Button color="orange" className={styles.headPostBtn}>
              <PlusIcon />
              <span>Post New</span>
            </Button>
          </div>
        </div>
        {/* Controls */}
        <div className={styles.controls}>
          <Input
            placeholder="Search Job"
            className={styles.input}
            value={search}
            onChange={handleChange}
            icon={<Magnifier className={styles.inputMagnifier} />}
          />
          <div className={styles.controlsRight}>
            <button className={styles.controlsBtn}>
              <SettingsIcon />
              <span>Filter</span>
            </button>
            <button className={styles.controlsBtn}>
              <ArchiveIcon />
              <span>Saved Jobs</span>
            </button>
          </div>
        </div>
        {/* Skills & Tags */}
        {/* List */}
        <ul className={styles.jobs}>
          <JobItem placeholder />
          {list.map(item => (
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
    </div>
  );
};

export default Jobs;
