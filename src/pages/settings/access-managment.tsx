import { useState } from 'react';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import SelectMembers from 'components/@pages/settings/SelectMembers';
import SelectRole from 'components/@pages/settings/SelectRole';
import styles from 'styles/pages/access-managment.module.scss';
import Button from 'ui/@buttons/Button/Button';

interface AccessManagmentProps {}
interface FormDataType {
  dao: {
    roles: string;
    members: string[];
  };
  project: {
    roles: string;
    members: string[];
  };
  task: {
    roles: string;
    members: string[];
  };
}

const AccessManagment: React.FC<AccessManagmentProps> = () => {
  const [formData, setFormData] = useState<FormDataType>({
    dao: {
      roles: '',
      members: [],
    },
    project: {
      roles: '',
      members: [],
    },
    task: {
      roles: '',
      members: [],
    },
  });

  return (
    <SettingsLayout>
      <ul className={styles.root}>
        <AccessManagmentItem title="Manage DAO">
          <SelectRole />
          <SelectMembers />
        </AccessManagmentItem>
        <AccessManagmentItem title="Manage project">
          <SelectRole />
          <SelectMembers />
        </AccessManagmentItem>
        <AccessManagmentItem title="Create Task">
          <SelectRole />
          <SelectMembers />
        </AccessManagmentItem>
        <li className={styles.controls}>
          <Button color='green' className={styles.saveBtn}>
            <span>Save</span>
          </Button>
        </li>
      </ul>
    </SettingsLayout>
  );
};

export default AccessManagment;
