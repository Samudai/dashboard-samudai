import React, { useEffect, useState } from 'react';
import Head from './elements/Head';
import dayjs from 'dayjs';
import { IProject } from 'types/Project';
import { Tabs } from './utils';
import styles from './styles/ProjectCalendar.module.scss';
import Grid from './elements/Grid';
import Days from './elements/Days';
import Months from './elements/Months';
import Weeks from './elements/Weeks';

interface ProjectCalendarProps {
  projects: IProject[];
}

const ProjectCalendar: React.FC<ProjectCalendarProps> = ({ projects }) => {
  const [month, setMonth] = useState(dayjs());
  const [activeTab, setActiveTab] = useState(Tabs.Day);

  useEffect(() => {
    setMonth(dayjs());
  }, [activeTab]);

  return (
    <div className={styles.root}>
      <Head
        month={month}
        activeTab={activeTab}
        onChangeMonth={setMonth}
        onChangeTab={setActiveTab}
      />
      <Grid>
        {activeTab === Tabs.Day && <Days month={month} projects={projects} />}
        {activeTab === Tabs.Week && <Weeks month={month} projects={projects} />}
        {activeTab === Tabs.Month && <Months month={month} projects={projects} />}
      </Grid>
    </div>
  );
};

export default ProjectCalendar;
