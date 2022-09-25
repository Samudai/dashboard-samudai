import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { IProject } from 'utils/types/Project';
import Calendar from 'components/@pages/totalProjects/elements/Calendar';
import Progress from 'components/@pages/totalProjects/elements/Progress';
import Projects from 'components/@pages/totalProjects/elements/Projects';
import Header from 'components/Header/Header';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ChartIcons from 'ui/SVG/chart';
import { ProjectApi } from 'utils/api/project';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import styles from 'styles/pages/projects.module.scss';

const TotalProjects = () => {
  const [projects, setProjects] = useState<IProject[]>([]);

  const fetchProjects = async () => {
    try {
      const data = await ProjectApi.getAll();
      setProjects(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={styles.content}>
        <div className={clsx('container', styles.container)}>
          <RouteHeader title={projects.length + ' Total Projects'}>
            <div className={styles.rate}>
              <p className={styles.rateName}>On time completed rate</p>
              <p className={styles.rateValue}>90%</p>
              <div className={styles.rateStats}>
                <ChartIcons.Increase />
                <span>3.1%</span>
              </div>
            </div>
          </RouteHeader>
          <Progress statistic={ProjectHelper.countStatusAll(projects)} />
          <Projects projects={projects.slice(0, 6)} />
          <Calendar projects={projects} />
        </div>
      </div>
    </div>
  );
};

export default TotalProjects;
