import { IProject } from 'root/@types/Project';
import Block from 'components/Block/Block';
import './LastActiveProject.scss';
import ProjectCard from 'components/ProjectCard/ProjectCard';

interface LastActiveProjectProps {
  project: IProject;
}

const LastActiveProject: React.FC<LastActiveProjectProps> = ({ project }) => {
  return (
    <Block className="last-active-project">
      <Block.Header className="last-active-project__header">
        <Block.Title className="last-active-project__title">Active Project</Block.Title>
      </Block.Header>
      <Block.Scrollable className='last-active-project__content'>
        <ProjectCard className='last-active-project__card' project={project} />
      </Block.Scrollable>
    </Block>
  );
};

export default LastActiveProject;
