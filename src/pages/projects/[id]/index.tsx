import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import clsx from 'clsx';
import { IProject } from 'utils/types/Project';
import routes from 'root/router/routes';
import { selectActiveDao } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import ProjectAttachments from 'components/@pages/project/elements/ProjectAttachments';
import ProjectInfo from 'components/@pages/project/elements/ProjectInfo';
import ProjectTasks from 'components/@pages/project/elements/ProjectTasks';
import Header from 'components/Header/Header';
import { ProjectList } from 'components/project';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import { ProjectApi } from 'utils/api/project';
import styles from 'styles/pages/projects-id.module.scss';

interface ProjectProps {}

const Project: React.FC<ProjectProps> = () => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [data, setData] = useState<IProject | null>(null);
  const activeDAO = useTypedSelector(selectActiveDao);
  const navigate = useNavigate();
  const params = useParams();

  const fetchProject = async () => {
    try {
      const projects = await ProjectApi.getAll();
      const project = await ProjectApi.getOne(params.id || '');
      setProjects(projects);
      setData(project);
    } catch (err) {
      navigate(routes.projectsTotal);
    }
  };

  useEffect(() => {
    fetchProject();
  }, []);

  useEffect(() => {
    console.log('Dao Changed to', activeDAO);
  }, [activeDAO]);

  return data && projects.length ? (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx('container', styles.container)}>
        <div className={styles.info}>
          <div className={styles.infoLeft}>
            <h3 className={styles.infoTitle}>{data.title}</h3>
            <ProjectInfo project={data} />
            <ProjectAttachments project={data} />
          </div>
          <div className={styles.infoRight}>
            <div className={styles.projectsHead}>
              <h3 className={styles.projectsTitle}>Projects</h3>
              <Button color="green" className={styles.projectNew}>
                <PlusIcon />
                <span>New Project</span>
              </Button>
            </div>
            <div className={styles.projectsList}>
              <ProjectList
                projects={projects.filter((project) => project.id !== data.id)}
              />
            </div>
          </div>
        </div>
        <ProjectTasks project={data} />
      </div>
    </div>
  ) : null;
};

export default Project;
