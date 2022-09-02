import clsx from 'clsx';
import { selectProjects } from 'store/features/projects/slice';
import { useTypedSelector } from 'hooks/useStore';
import Header from 'components/Header/Header';
import Projects from 'components/@pages/totalProjects/elements/Projects';
import Progress from 'components/@pages/totalProjects/elements/Progress';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ChartIcons from 'ui/SVG/chart';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import styles from './TotalProjects.module.scss';

const TotalProjects = () => {
  const { data: projects } = useTypedSelector(selectProjects);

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
        </div>
      </div>
    </div>
  );
};

export default TotalProjects;
