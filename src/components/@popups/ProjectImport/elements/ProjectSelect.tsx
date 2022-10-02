import clsx from 'clsx';
import React from 'react';
// import styles from 'components/payments/styles/CurrencySelect.module.scss';
import Select from 'ui/@form/Select/Select';

interface IProject {
  id: string;
  name: string;
}
interface ProjectSelectProps {
  className?: string;
  active: IProject;
  projects: IProject[];
  onChangeProject: (project: IProject) => void;
}

const ProjectSelect: React.FC<ProjectSelectProps> = ({
  active,
  projects,
  onChangeProject,
  className,
}) => {
  return (
    <React.Fragment></React.Fragment>
    // <Select className={clsx(styles.root, className)} closeClickItem closeClickOuside>
    //   <Select.Button className={styles.btn} arrow>
    //     <div className={styles.content}>
    //       <p className={styles.name}>{active.name}</p>
    //     </div>
    //   </Select.Button>
    //   <Select.List className={styles.list}>
    //     {projects.map((cur) => (
    //       <Select.Item
    //         key={cur.name}
    //         className={styles.item}
    //         onClick={() => onChangeProject(cur)}
    //       >
    //         <div className={styles.content}>
    //           <p className={styles.name}>{cur.name}</p>
    //         </div>
    //       </Select.Item>
    //     ))}
    //   </Select.List>
    // </Select>
  );
};

export default ProjectSelect;
