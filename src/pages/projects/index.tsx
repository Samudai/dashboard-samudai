import { useEffect, useState } from 'react';
import { Project } from '@samudai_xyz/gateway-consumer-types/dist/types';
import clsx from 'clsx';
import { IProject } from 'utils/types/Project';
import { selectActiveDao } from 'store/features/common/slice';
import { addProjects } from 'store/features/projects/projectSlice';
import { useGetProjectByMemberIdMutation } from 'store/services/projects/totalProjects';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Calendar from 'components/@pages/totalProjects/elements/Calendar';
import Progress from 'components/@pages/totalProjects/elements/Progress';
import Projects from 'components/@pages/totalProjects/elements/Projects';
import data from 'components/@signup/ProfileSetup/steps/SetupOpensea/data';
import Header from 'components/Header/Header';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ChartIcons from 'ui/SVG/chart';
import { ProjectApi } from 'utils/api/project';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import styles from 'styles/pages/projects.module.scss';

const TotalProjects = () => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const activeDAO = useTypedSelector(selectActiveDao);
  const dispatch = useTypedDispatch();
  const payload = {
    member_id: 'cd40455c-ac28-4cca-9519-459c3e10ccd8',
    daos: [
      {
        dao_id: activeDAO,
        roles: [
          '5927ee58-1ffa-45b9-970b-d293a195439c',
          'bf5a5bb5-6951-4412-b746-977635f18d64',
        ],
      },
    ],
  };
  const [getProjects, { data: getProjectsData, isSuccess }] =
    useGetProjectByMemberIdMutation();
  // if (isSuccess && getProjectsData) {
  //   setProjects(getProjectsData.data);
  //   addProjects(getProjectsData.data);
  // }

  const fetchProjects = async () => {
    try {
      const data = await ProjectApi.getAll();
      setProjects(data);
    } catch (e) {
      console.log(e);
    }
  };
  const fetchProjects1 = async () => {
    getProjects(payload)
      .unwrap()
      .then((res) => {
        // const projects = res.data.map((project: Project) => {
        //   return {
        //     ...project,
        //     dao_id: activeDAO,
        //     manager: {
        //       fullname: '',
        //       id: '',
        //     },
        //   };
        // });
        // setProjects(res.data);
        // dispatch(addProjects(res.data));
      })
      .catch((err) => {
        console.error(err);
      });
  };
  // useEffect(() => {
  //   fetchProjects();
  // }, []);

  useEffect(() => {
    fetchProjects();
    console.log('Dao Changed to', activeDAO);
  }, [activeDAO]);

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
