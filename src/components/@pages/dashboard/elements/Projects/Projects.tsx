import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import { selectActiveDao, selectRoles } from 'store/features/common/slice';
import { addProjects } from 'store/features/projects/projectSlice';
import { selectProjects } from 'store/features/projects/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import { useGetProjectByMemberIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import { getMemberId } from 'utils/utils';
import ProjectsItem from './ProjectsItem';
import ProjectsSkeleton from './ProjectsSkeleton';
import '../../styles/Projects.scss';

enum ProjectStatuses {
  Progress = 'progress',
  Completed = 'completed',
}

const Projects: React.FC = () => {
  // const { data, isLoading } = useTypedSelector(selectProjects);
  const [type, setType] = useState<ProjectStatuses>(ProjectStatuses.Progress);

  const media = { '< 400': 'small' };

  const isCompleted = ProjectStatuses.Completed === type;
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const roles = useTypedSelector(selectRoles);
  const dispatch = useTypedDispatch();
  const localData = localStorage.getItem('signUp');
  const parsedData = !!localData && JSON.parse(localData);
  const member_id = !!parsedData && parsedData.member_id;
  const [getProjects, { data, isSuccess, isLoading }] = useGetProjectByMemberIdMutation();
  const items = data?.data?.filter((p) => p.completed === isCompleted);
  const [getDao] = useLazyGetDaoQuery();
  const { memberid } = useParams();
  const [userData, setUserData] = useState<any[]>([]);

  useEffect(() => {
    const obj: any = [];
    getDao(getMemberId())
      .unwrap()
      .then((res) => {
        console.log('res', { res });
        res?.data?.forEach((val) => {
          obj.push({
            roles: val.roles.map((role: any) => role.role_id),
            dao_id: val.dao_id,
          });
        });
        setUserData(obj);
        console.log({ obj });
      })
      .catch((err) => {
        console.error(err);
      });
  }, [getDao, memberid]);

  const payload = {
    member_id: member_id,
    daos: userData,
  };
  const fetchProjects = async () => {
    getProjects(payload)
      .unwrap()
      .then((res) => {
        dispatch(addProjects(res?.data));
      })
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    fetchProjects();
  }, [daoid!]);

  return (
    <Block media={media} className="projects">
      <Block.Header>
        <Block.Title>Projects</Block.Title>
      </Block.Header>
      <div className="projects__tabs">
        <button
          className={clsx('projects__tabs-btn', {
            active: type === ProjectStatuses.Progress,
          })}
          disabled={isLoading && type !== ProjectStatuses.Progress}
          onClick={setType.bind(null, ProjectStatuses.Progress)}
        >
          On Progress
        </button>
        <button
          className={clsx('projects__tabs-btn', {
            active: type === ProjectStatuses.Completed,
          })}
          disabled={isLoading && type !== ProjectStatuses.Completed}
          onClick={setType.bind(null, ProjectStatuses.Completed)}
        >
          Completed
        </button>
      </div>
      <Block.Scrollable>
        <Skeleton
          className="projects__list"
          component="ul"
          loading={isLoading}
          skeleton={<ProjectsSkeleton />}
          afterStart={
            <>
              <li className="projects-item projects-item_title">
                <div className="projects-item__col projects-item__col_name">
                  <h5 className="projects-item__title">Project Name</h5>
                </div>
                <div className="projects-item__col projects-item__col_start-date">
                  <h5 className="projects-item__title">Start Date</h5>
                </div>
                <div className="projects-item__col projects-item__col_end-date">
                  <h5 className="projects-item__title">End Date</h5>
                </div>
                <div className="projects-item__col projects-item__col_progress">
                  <h5 className="projects-item__title">Project Progress</h5>
                </div>
              </li>
            </>
          }
        >
          {(items || [])?.length > 0 ? (
            items
              ?.slice(0, 5)
              .map((project) => (
                <ProjectsItem key={project.project_id} project={project} />
              ))
          ) : (
            <div style={{ textAlign: 'center', color: '#dedede', margin: '20px 0px' }}>
              No Projects to display
            </div>
          )}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Projects;
