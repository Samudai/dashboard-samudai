import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import async from 'react-select/dist/declarations/src/async/index';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import { Project } from '@samudai_xyz/gateway-consumer-types/dist/types';
import clsx from 'clsx';
import { selectActiveDao, selectRoles } from 'store/features/common/slice';
import { addProjects } from 'store/features/projects/projectSlice';
import { useGetProjectByMemberIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Calendar from 'components/@pages/totalProjects/elements/Calendar';
import Progress from 'components/@pages/totalProjects/elements/Progress';
import Projects from 'components/@pages/totalProjects/elements/Projects';
import data from 'components/@signup/ProfileSetup/steps/SetupOpensea/data';
import Header from 'components/Header/Header';
import Loader from 'components/Loader/Loader';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ChartIcons from 'ui/SVG/chart';
import { ProjectApi } from 'utils/api/project';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import { IProject } from 'utils/types/Project';
import styles from 'styles/pages/projects.module.scss';


const TotalProjects = () => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [projects1, setProjects1] = useState<ProjectResponse[]>([]);
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const roles = useTypedSelector(selectRoles);
  const dispatch = useTypedDispatch();
  const localData = localStorage.getItem('signUp');
  const parsedData = !!localData && JSON.parse(localData);
  const member_id = !!parsedData && parsedData.member_id;

  const [getProjects, result] = useGetProjectByMemberIdMutation({
    fixedCacheKey: activeDAO,
  });
  // if (isSuccess && getProjectsData) {
  //   setProjects(getProjectsData.data);
  //   addProjects(getProjectsData.data);
  // }

  const afterFetch = async (res: any) => {
    try {
      setProjects1(res?.data.filter((val: ProjectResponse) => val.access !== 'hidden'));
      dispatch(
        addProjects(res?.data.filter((val: ProjectResponse) => val.access !== 'hidden'))
      );
    } catch (err) {
      console.log(err);
    }
  };

  const fetchProjects = async () => {
    try {
      const data = await ProjectApi.getAll();
      setProjects(data);
    } catch (e) {
      console.log(e);
    }
  };
  const fetchProjects1 = useCallback(async () => {
    const payload = {
      member_id: member_id,
      daos: [
        {
          dao_id: daoid!,
          roles,
        },
      ],
    };

    if (result.data) {
      afterFetch(result.data);
    } else {
      getProjects(payload)
        .unwrap()
        .then((res) => {
          afterFetch(res);
        })
        .catch((err) => {
          console.error(err);
        });
    }
  }, [daoid, roles]);

  // useEffect(() => {
  //   fetchProjects();
  // }, []);

  useEffect(() => {
    // fetchProjects();
    activeDAO && fetchProjects1();
    console.log('Dao Changed to', daoid);
  }, [daoid, activeDAO]);

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={styles.content}>
        {result.isLoading ? (
          <Loader />
        ) : (
          <div className={clsx('container', styles.container)}>
            <RouteHeader
              title={
                projects1.filter((val) => val.access !== 'hidden').length +
                ' Total Projects'
              }
            >
              {/* <div className={styles.rate}>
                <p className={styles.rateName}>On time completed rate</p>
                <p className={styles.rateValue}>90%</p>
                <div className={styles.rateStats}>
                  <ChartIcons.Increase />
                  <span>3.1%</span>
                </div>
              </div> */}
            </RouteHeader>
            <Progress
              statistic={ProjectHelper.countStatusAll(projects)}
              projects={projects1}
            />
            <Projects projects={projects1} fetch1={fetchProjects1} />
            <Calendar projects={projects1} />
          </div>
        )}
      </div>
    </div>
  );
};

export default TotalProjects;