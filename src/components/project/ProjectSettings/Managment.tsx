import { useEffect, useState } from 'react';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import { useLazyGetProjectAccessQuery } from 'store/services/projects/totalProjects';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import SelectMembers from 'components/@pages/settings/SelectMembers';
import SelectRole from 'components/@pages/settings/SelectRole1';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import styles from '../styles/Managment.module.scss';

interface ManagmentProps {
  project: ProjectResponse;
}

enum Visibility {
  PUBLIC = 'Public',
  PRIVATE = 'Private',
}

const ProjectSettingsManagment: React.FC<ManagmentProps> = ({ project }) => {
  const [visibility, setVisibility] = useState(Visibility.PUBLIC);
  const [roles, setRoles] = useState<string[]>([]);
  const [getRoles] = useLazyGetProjectAccessQuery();
  useEffect(() => {
    const fun = async () => {
      try {
        const res = await getRoles(project?.project_id!);
      } catch (err) {
        console.error(err);
      }
    };
    fun();
  }, []);

  return (
    <div className={styles.root}>
      <AccessManagmentItem title="Manage Project">
        <SelectRole roles={[]} />
        <SelectMembers />
      </AccessManagmentItem>
      <AccessManagmentItem title="Create Task">
        <SelectRole roles={[]} />
        <SelectMembers />
      </AccessManagmentItem>
      <AccessManagmentItem title="Visibility">
        <ul className={styles.visibility}>
          {Object.values(Visibility).map((vis) => (
            <li
              className={styles.visibilityItem}
              data-active={visibility === vis}
              onClick={() => setVisibility(vis)}
              key={vis}
            >
              <Checkbox
                active={visibility === vis}
                className={styles.visibilityCheckbox}
              />
              <p className={styles.visibilityName}>{vis}</p>
            </li>
          ))}
        </ul>
      </AccessManagmentItem>
      {visibility === Visibility.PRIVATE && (
        <AccessManagmentItem title="View">
          {/* <SelectRole /> */}
          <SelectMembers />
        </AccessManagmentItem>
      )}
      <Button color="green" className={styles.saveBtn}>
        <span>Save</span>
      </Button>
    </div>
  );
};

export default ProjectSettingsManagment;
