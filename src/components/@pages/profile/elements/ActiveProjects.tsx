import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { selectActiveDao, selectRoles } from 'store/features/common/slice';
import { selectProjects } from 'store/features/projects/slice';
import { useGetProjectByMemberIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import { ProjectList } from 'components/project';
import '../styles/ActiveProjects.scss';

const ActiveProjects: React.FC = () => {
  const activeDAO = useTypedSelector(selectActiveDao);
  const roles = useTypedSelector(selectRoles);
  const dispatch = useTypedDispatch();
  const { memberid } = useParams();
  const payload = {
    member_id: memberid!,
    daos: [
      {
        dao_id: activeDAO,
        roles,
      },
    ],
  };
  const [getProjects, { data, isSuccess }] = useGetProjectByMemberIdMutation();

  const fetchProjects = async () => {
    getProjects(payload)
      .unwrap()
      .then((res) => {})
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    // fetchProjects();
    fetchProjects();
    console.log('Dao Changed to', activeDAO);
  }, [activeDAO, roles, memberid]);

  return (
    <Block className="active-projects">
      <Block.Header>
        <Block.Title>Active Projects</Block.Title>
      </Block.Header>
      <Block.Scrollable className="active-projects__scrollable">
        <ProjectList
          className="active-projects__projects"
          projects={
            data ? data?.data?.filter((project) => project.completed === false) : []
          }
        />
      </Block.Scrollable>
    </Block>
  );
};

export default ActiveProjects;
