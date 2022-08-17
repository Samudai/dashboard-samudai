import Block from 'components/Block/Block';
import ProjectList from 'components/ProjectList/ProjectList';
import { useTypedSelector } from 'hooks/useStore';
import { selectProjects } from 'store/features/projects/slice';
import './AllProjects.scss';

const AllProjects: React.FC = (props) => {
  const { data } = useTypedSelector(selectProjects);
  
  return (
    <Block className='all-projects'>
      <Block.Header className='all-projects__header'>
        <Block.Title className='all-projects__title'>All Projects</Block.Title>
      </Block.Header>
      <Block.Scrollable className='all-projects__content'>
        <ProjectList 
          className='all-rojects__list'
          projects={data}
        />      
      </Block.Scrollable>
    </Block>
  );
}

export default AllProjects;