import { selectProjects } from 'store/features/projects/slice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import ProfileProjects from 'components/ProfileProjects/ProfileProjects';
import './ActiveProjects.scss';

const ActiveProjects: React.FC = () => {
  const { data } = useTypedSelector(selectProjects);

  return (
    <Block className="active-projects">
      <Block.Header>
        <Block.Title>Active Projects</Block.Title>
      </Block.Header>
      <Block.Scrollable className="active-projects__scrollable">
        <ProfileProjects
          className="active-projects__projects"
          projects={data.filter((project) => !project.is_complete)}
        />
      </Block.Scrollable>
    </Block>
  );
};

export default ActiveProjects;
