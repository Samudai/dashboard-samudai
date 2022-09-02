import Block from 'components/Block/Block';
import ProjectList from 'components/ProjectList/ProjectList';
import { useTypedSelector } from 'hooks/useStore';
import { selectProjects } from 'store/features/projects/slice';
import styles from '../styles/AllProjects.module.scss';

interface AllProjectsProps {
  showProjects: boolean;
  setShowProjects: () => void;
}

const AllProjects: React.FC<AllProjectsProps> = ({
  setShowProjects,
  showProjects
}) => {
  const { data } = useTypedSelector(selectProjects);
  
  return (
    <Block className={styles.root}>
      <Block.Header className={styles.header}>
        <Block.Title className={styles.title}>All Projects</Block.Title>
        <button onClick={setShowProjects} className={styles.showMore}>
          {showProjects ? "Show Less" : "Show More"}
        </button>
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