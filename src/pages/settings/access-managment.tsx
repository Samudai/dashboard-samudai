import { useEffect, useState } from 'react';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { selectActiveDao } from 'store/features/common/slice';
import { roles } from 'store/services/Settings/model';
import {
  useCreateAccessMutation,
  useLazyGetAccessQuery,
  useLazyGetRolesQuery,
  useUpdateAccessMutation,
} from 'store/services/Settings/settings';
import { useTypedSelector } from 'hooks/useStore';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import SelectMembers from 'components/@pages/settings/SelectMembers';
import SelectRole from 'components/@pages/settings/SelectRole';
import Button from 'ui/@buttons/Button/Button';
import styles from 'styles/pages/access-managment.module.scss';

interface AccessManagmentProps {}
export interface FormDataType {
  dao: {
    roles: string[];
    members: string[];
  };
  project: {
    roles: string[];
    members: string[];
  };
  task: {
    roles: string[];
    members: string[];
  };
  view: {
    roles: string[];
    members: string[];
  };
}

const AccessManagment: React.FC<AccessManagmentProps> = () => {
  const [getRoles] = useLazyGetRolesQuery();
  const [getAccess] = useLazyGetAccessQuery();
  const [createAccess] = useCreateAccessMutation();
  const [updateAccess] = useUpdateAccessMutation();
  const activeDao = useTypedSelector(selectActiveDao);
  const [roles, setRoles] = useState<roles[]>([]);
  const [load, setLoad] = useState(false);
  const [formData, setFormData] = useState<FormDataType>({
    dao: {
      roles: [],
      members: [],
    },
    project: {
      roles: [],
      members: [],
    },
    task: {
      roles: [],
      members: [],
    },
    view: {
      roles: [],
      members: [],
    },
  });
  const [create, setCreate] = useState<{
    dao: boolean;
    project: boolean;
    task: boolean;
    view: boolean;
  }>({
    dao: true,
    project: true,
    task: true,
    view: true,
  });
  const [defaultOptionsDao, setDefaultOptionsDAO] = useState<any>([]);
  const [defaultOptionsProject, setDefaultOptionsProject] = useState<any>([]);
  const [defaultOptionsTask, setDefaultOptionsTask] = useState<any>([]);
  const [defaultOptionsView, setDefaultOptionsView] = useState<any>([]);

  useEffect(() => {
    getRoles(activeDao)
      .unwrap()
      .then((res) => {
        setRoles(res?.data?.roles);
        setLoad(true);
      });
  }, [
    activeDao,
    getRoles,
    getAccess,
    formData.dao.roles,
    formData.project.roles,
    formData.task.roles,
    formData.view.roles,
    formData.dao.members,
    formData.project.members,
    formData.task.members,
    formData.view.members,
  ]);

  useEffect(() => {
    getAccess(activeDao)
      .unwrap()
      .then((res) => {
        const dao = res?.data?.find(
          (res) => res.access === AccessEnums.AccessType.MANAGE_DAO
        );
        const project = res?.data?.find(
          (res) => res.access === AccessEnums.AccessType.MANAGE_PROJECT
        );
        const task = res?.data?.find(
          (res) => res.access === AccessEnums.AccessType.CREATE_TASK
        );
        const view = res?.data?.find((res) => res.access === AccessEnums.AccessType.VIEW);
        if (dao?.roles?.length || dao?.members?.length) {
          setCreate((prev) => ({
            ...prev,
            dao: false,
          }));
        }
        if (project?.roles?.length || project?.members?.length) {
          setCreate((prev) => ({
            ...prev,
            project: false,
          }));
        }
        if (task?.roles?.length || task?.members?.length) {
          setCreate((prev) => ({
            ...prev,
            task: false,
          }));
        }
        if (view?.roles?.length || view?.members?.length) {
          setCreate((prev) => ({
            ...prev,
            view: false,
          }));
        }

        setFormData({
          dao: {
            roles:
              res?.data?.find((res) => res.access === AccessEnums.AccessType.MANAGE_DAO)
                ?.roles || [],
            members:
              res?.data?.find((res) => res.access === AccessEnums.AccessType.MANAGE_DAO)
                ?.members || [],
          },
          project: {
            roles:
              res?.data?.find(
                (res) => res.access === AccessEnums.AccessType.MANAGE_PROJECT
              )?.roles || [],
            members:
              res?.data?.find(
                (res) => res.access === AccessEnums.AccessType.MANAGE_PROJECT
              )?.members || [],
          },
          task: {
            roles:
              res?.data?.find((res) => res.access === AccessEnums.AccessType.CREATE_TASK)
                ?.roles || [],
            members:
              res?.data?.find((res) => res.access === AccessEnums.AccessType.CREATE_TASK)
                ?.members || [],
          },
          view: {
            roles:
              res?.data?.find((res) => res.access === AccessEnums.AccessType.VIEW)
                ?.roles || [],
            members:
              res?.data?.find((res) => res.access === AccessEnums.AccessType.VIEW)
                ?.members || [],
          },
        });
      });
  }, [activeDao, getAccess, getRoles]);

  useEffect(() => {
    const optionsDao: any[] = [];
    const optionsProject: any[] = [];
    const optionsTask: any[] = [];
    const optionsView: any[] = [];
    roles.forEach((val) => {
      if (formData.dao.roles.includes(val.role_id)) {
        optionsDao.push({
          label: val.role_id,
          value: val.name,
        });
      }
      if (formData.project.roles.includes(val.role_id)) {
        optionsProject.push({
          label: val.role_id,
          value: val.name,
        });
      }
      if (formData.task.roles.includes(val.role_id)) {
        optionsTask.push({
          label: val.role_id,
          value: val.name,
        });
      }
      if (formData.view.roles.includes(val.role_id)) {
        optionsView.push({
          label: val.role_id,
          value: val.name,
        });
      }
    });
    setDefaultOptionsDAO(optionsDao);
    setDefaultOptionsProject(optionsProject);
    setDefaultOptionsTask(optionsTask);
    setDefaultOptionsView(optionsView);
  }, [activeDao, getAccess, getRoles, roles]);

  const handleSaveDao = () => {
    if (create.dao) {
      createAccess({
        access: {
          dao_id: activeDao,
          roles: formData.dao.roles,
          members: formData.dao.members,
          access: AccessEnums.AccessType.MANAGE_DAO,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      updateAccess({
        access: {
          dao_id: activeDao,
          roles: formData.dao.roles,
          members: formData.dao.members,
          access: AccessEnums.AccessType.MANAGE_DAO,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const handleSaveProject = () => {
    if (create.project) {
      createAccess({
        access: {
          dao_id: activeDao,
          roles: formData.project.roles,
          members: formData.project.members,
          access: AccessEnums.AccessType.MANAGE_PROJECT,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      updateAccess({
        access: {
          dao_id: activeDao,
          roles: formData.project.roles,
          members: formData.project.members,
          access: AccessEnums.AccessType.MANAGE_PROJECT,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const handleSaveTask = () => {
    if (create.task) {
      createAccess({
        access: {
          dao_id: activeDao,
          roles: formData.task.roles,
          members: formData.task.members,
          access: AccessEnums.AccessType.CREATE_TASK,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      updateAccess({
        access: {
          dao_id: activeDao,
          roles: formData.task.roles,
          members: formData.task.members,
          access: AccessEnums.AccessType.CREATE_TASK,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const handleSaveView = () => {
    if (create.view) {
      createAccess({
        access: {
          dao_id: activeDao,
          roles: formData.view.roles,
          members: formData.view.members,
          access: AccessEnums.AccessType.VIEW,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      updateAccess({
        access: {
          dao_id: activeDao,
          roles: formData.view.roles,
          members: formData.view.members,
          access: AccessEnums.AccessType.VIEW,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  return load ? (
    <SettingsLayout>
      <ul className={styles.root}>
        <AccessManagmentItem title="Manage DAO">
          <SelectRole
            roles={roles || []}
            setFormData={setFormData}
            id="dao"
            formData={formData}
            defaultOptions={defaultOptionsDao}
          />
          <SelectMembers />
        </AccessManagmentItem>
        <li className={styles.controls}>
          <Button color="green" className={styles.saveBtn} onClick={handleSaveDao}>
            <span>Save</span>
          </Button>
        </li>
        <AccessManagmentItem title="Manage project">
          <SelectRole
            roles={roles || []}
            setFormData={setFormData}
            id="project"
            formData={formData}
            defaultOptions={defaultOptionsProject}
          />
          <SelectMembers />
        </AccessManagmentItem>
        <li className={styles.controls}>
          <Button color="green" className={styles.saveBtn} onClick={handleSaveProject}>
            <span>Save</span>
          </Button>
        </li>
        <AccessManagmentItem title="Create Task">
          <SelectRole
            roles={roles || []}
            setFormData={setFormData}
            id="task"
            formData={formData}
            defaultOptions={defaultOptionsTask}
          />
          <SelectMembers />
        </AccessManagmentItem>
        <li className={styles.controls}>
          <Button color="green" className={styles.saveBtn} onClick={handleSaveTask}>
            <span>Save</span>
          </Button>
        </li>
        <AccessManagmentItem title="View">
          <SelectRole
            roles={roles || []}
            setFormData={setFormData}
            id="view"
            formData={formData}
            defaultOptions={defaultOptionsView}
          />
          <SelectMembers />
        </AccessManagmentItem>
        <li className={styles.controls}>
          <Button color="green" className={styles.saveBtn} onClick={handleSaveView}>
            <span>Save</span>
          </Button>
        </li>
      </ul>
    </SettingsLayout>
  ) : (
    <div></div>
  );
};

export default AccessManagment;
