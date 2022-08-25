import Block from 'components/Block/Block';
import ProjectList from 'components/ProjectList/ProjectList';
import { useTypedSelector } from 'hooks/useStore';
import { selectProjects } from 'store/features/projects/slice';
import styles from './AllProjects.module.scss';

const AllProjects: React.FC = (props) => {
  const { data } = useTypedSelector(selectProjects);
  
  return (
    <Block className={styles.root}>
      <Block.Header className={styles.header}>
        <Block.Title className={styles.title}>All Projects</Block.Title>
        <button className={styles.showMore}>Show More</button>
      </Block.Header>
      <Block.Scrollable className={styles.content}>
        <ProjectList 
          className={styles.list}
          projects={data}
        />      
      </Block.Scrollable>
    </Block>
  );
}

export default AllProjects;