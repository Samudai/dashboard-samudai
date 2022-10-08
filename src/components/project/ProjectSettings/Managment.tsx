import { useState } from 'react';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import SelectMembers from 'components/@pages/settings/SelectMembers';
import SelectRole from 'components/@pages/settings/SelectRole';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import styles from '../styles/Managment.module.scss';

interface ManagmentProps {}

enum Visibility {
  PUBLIC = 'Public',
  PRIVATE = 'Private',
}

const ProjectSettingsManagment: React.FC<ManagmentProps> = () => {
  const [visibility, setVisibility] = useState(Visibility.PUBLIC);

  return (
    <div className={styles.root}>
      <AccessManagmentItem title="Manage Project">
        {/* <SelectRole /> */}
        <SelectMembers />
      </AccessManagmentItem>
      <AccessManagmentItem title="Create Task">
        {/* <SelectRole /> */}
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
