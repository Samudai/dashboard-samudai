import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getSettingsRoutes } from '../utils/settings-routes';
import { AccessEnums, ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import { DAO } from '@samudai_xyz/gateway-consumer-types/dist/types';
import { IMember } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { selectAccess, selectAccessList, selectActiveDao } from 'store/features/common/slice';
import { roles } from 'store/services/Settings/model';
import {
    useCreateAccessMutation,
    useLazyGetAccessQuery,
    useLazyGetRolesQuery,
    useUpdateAccessMutation,
    useUpdateAllAccessMutation,
} from 'store/services/Settings/settings';
import store from 'store/store';
import { useTypedSelector } from 'hooks/useStore';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import SelectMembers from 'components/@pages/settings/SelectMembers';
import SelectRole from 'components/@pages/settings/SelectRole';
import { SettingsItem } from 'components/@pages/settings/settings-item';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import { updateActivity } from 'utils/activity/updateActivity';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from 'styles/pages/access-managment.module.scss';

interface AccessManagmentProps {}
export interface FormDataType {
    dao: {
        roles: string[];
        members: IMember[];
    };
    project: {
        roles: string[];
        members: IMember[];
    };
    payment: {
        roles: string[];
        members: IMember[];
    };
    job: {
        roles: string[];
        members: IMember[];
    };
    task: {
        roles: string[];
        members: IMember[];
    };
    view: {
        roles: string[];
        members: IMember[];
    };
}

const AccessManagment: React.FC<AccessManagmentProps> = () => {
    const [getRoles, { isSuccess: rolesSuccess }] = useLazyGetRolesQuery();
    const [getAccess, { isSuccess: accessSuccess }] = useLazyGetAccessQuery();
    const [createAccess] = useCreateAccessMutation();
    const [updateAccess] = useUpdateAccessMutation();
    const [updateAllAccess] = useUpdateAllAccessMutation();
    const activeDao = useTypedSelector(selectActiveDao);
    const [roles, setRoles] = useState<roles[]>([]);
    const [load, setLoad] = useState(false);
    const { daoid } = useParams();
    const access = useTypedSelector(selectAccessList)[daoid!]?.includes(AccessEnums.AccessType.MANAGE_DAO);
    const [formData, setFormData] = useState<FormDataType>({
        dao: {
            roles: [],
            members: [],
        },
        project: {
            roles: [],
            members: [],
        },
        payment: {
            roles: [],
            members: [],
        },
        job: {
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

    const navigate = useNavigate();
    useEffect(() => {
        if (!access && !!activeDao) {
            navigate(`${activeDao}/dashboard/1`);
        }
    }, [activeDao]);

    useEffect(() => {
        const fun = async () => {
            const roles = await getRoles(activeDao!);
            setRoles(roles?.data?.data?.roles || []);
            const access = await getAccess(activeDao!);
            setLoad(true);
            setFormData((prev) => ({
                ...prev,
                dao: {
                    roles:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_DAO
                        )?.roles || [],
                    members:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_DAO
                        )?.members || [],
                },
                project: {
                    roles:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_PROJECT
                        )?.roles || [],
                    members:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_PROJECT
                        )?.members || [],
                },
                payment: {
                    roles:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_PAYMENT
                        )?.roles || [],
                    members:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_PAYMENT
                        )?.members || [],
                },
                job: {
                    roles:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_JOB
                        )?.roles || [],
                    members:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.MANAGE_JOB
                        )?.members || [],
                },
                task: {
                    roles:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.CREATE_TASK
                        )?.roles || [],
                    members:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.CREATE_TASK
                        )?.members || [],
                },
                view: {
                    roles:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.VIEW
                        )?.roles || [],
                    members:
                        access?.data?.data?.find(
                            (res) => res.access === AccessEnums.AccessType.VIEW
                        )?.members || [],
                },
            }));
        };
        fun();
    }, [activeDao]);

    console.log(formData);

    // const handleSaveDao = () => {
    //     updateAccess({
    //         access: {
    //             dao_id: activeDao!,
    //             roles: formData.dao.roles,
    //             members: formData.dao.members.map((member) => member.member_id),
    //             access: AccessEnums.AccessType.MANAGE_DAO,
    //         },
    //     })
    //         .unwrap()
    //         .then((res) => {
    //             toast('Success', 5000, 'Updated Access', 'Successfully updated Dao Access')();
    //             // sendNotification({
    //             //   to: [activeDao!],
    //             //   for: NotificationsEnums.NotificationFor.ADMIN,
    //             //   from: getMemberId(),
    //             //   origin: '/access/updateDao',
    //             //   by: NotificationsEnums.NotificationCreatedby.MEMBER,
    //             //   metadata: {
    //             //     id: activeDao!,
    //             //     extra: {
    //             //       header: 'Dao Access Updated',
    //             //       body: `${
    //             //         store.getState().commonReducer.userName
    //             //       } updated dao access`,
    //             //     },
    //             //     // id: paymentMock.payment_id,
    //             //   },
    //             //   type: NotificationsEnums.SocketEventsToService.GENERAL_NOTIFICATION,
    //             // });
    //             updateActivity({
    //                 dao_id: activeDao!,
    //                 member_id: getMemberId(),
    //                 project_id: '',
    //                 task_id: '',
    //                 discussion_id: '',
    //                 job_id: '',
    //                 payment_id: '',
    //                 bounty_id: '',
    //                 action_type: ActivityEnums.ActionType.DAO_ACCESS_UPDATED,
    //                 visibility: ActivityEnums.Visibility.PUBLIC,
    //                 member: {
    //                     username: store.getState().commonReducer?.member?.data.username || '',
    //                     profile_picture:
    //                         store.getState().commonReducer?.member?.data.profile_picture || '',
    //                 },
    //                 dao: {
    //                     dao_name: store.getState().commonReducer?.activeDaoName || '',
    //                     profile_picture: store.getState().commonReducer?.profilePicture || '',
    //                 },
    //                 project: {
    //                     project_name: '',
    //                 },
    //                 task: {
    //                     task_name: '',
    //                 },
    //                 action: {
    //                     message: '',
    //                 },
    //                 metadata: {},
    //             });
    //             console.log(res);
    //         })
    //         .catch((err) => {
    //             toast(
    //                 'Failure',
    //                 5000,
    //                 'Unable to update access',
    //                 'There was an error while updating access. Please refresh the page and try again'
    //             )();
    //             console.log(err);
    //         });
    // };

    // const handleSaveProject = () => {
    //     updateAccess({
    //         access: {
    //             dao_id: activeDao!,
    //             roles: formData.project.roles,
    //             members: formData.project.members.map((member) => member.member_id),
    //             access: AccessEnums.AccessType.MANAGE_PROJECT,
    //         },
    //     })
    //         .unwrap()
    //         .then((res) => {
    //             toast('Success', 5000, 'Updated Access', 'Successfully updated Project Access')();
    //             // sendNotification({
    //             //   to: [activeDao!],
    //             //   for: NotificationsEnums.NotificationFor.ADMIN,
    //             //   from: getMemberId(),
    //             //   origin: '/access/updateProject',
    //             //   by: NotificationsEnums.NotificationCreatedby.MEMBER,
    //             //   metadata: {
    //             //     id: activeDao!,
    //             //     extra: {
    //             //       header: 'Project Access Updated',
    //             //       body: `${
    //             //         store.getState().commonReducer.userName
    //             //       } updated project access for DAO`,
    //             //     },
    //             //     // id: paymentMock.payment_id,
    //             //   },
    //             //   type: NotificationsEnums.SocketEventsToService.GENERAL_NOTIFICATION,
    //             // });
    //             updateActivity({
    //                 dao_id: activeDao!,
    //                 member_id: getMemberId(),
    //                 project_id: '',
    //                 task_id: '',
    //                 discussion_id: '',
    //                 job_id: '',
    //                 payment_id: '',
    //                 bounty_id: '',
    //                 action_type: ActivityEnums.ActionType.PROJECT_COMMON_ACCESS_UPDATED,
    //                 visibility: ActivityEnums.Visibility.PUBLIC,
    //                 member: {
    //                     username: store.getState().commonReducer?.member?.data.username || '',
    //                     profile_picture:
    //                         store.getState().commonReducer?.member?.data.profile_picture || '',
    //                 },
    //                 dao: {
    //                     dao_name: store.getState().commonReducer?.activeDaoName || '',
    //                     profile_picture: store.getState().commonReducer?.profilePicture || '',
    //                 },
    //                 project: {
    //                     project_name: '',
    //                 },
    //                 task: {
    //                     task_name: '',
    //                 },
    //                 action: {
    //                     message: '',
    //                 },
    //                 metadata: {},
    //             });
    //             console.log(res);
    //         })
    //         .catch((err) => {
    //             toast(
    //                 'Failure',
    //                 5000,
    //                 'Unable to update access',
    //                 'There was an error while updating access. Please refresh the page and try again'
    //             )();
    //             console.log(err);
    //         });
    // };

    // const handleSaveTask = () => {
    //     updateAccess({
    //         access: {
    //             dao_id: activeDao!,
    //             roles: formData.task.roles,
    //             members: formData.task.members.map((res) => res.member_id),
    //             access: AccessEnums.AccessType.CREATE_TASK,
    //         },
    //     })
    //         .unwrap()
    //         .then((res) => {
    //             toast('Success', 5000, 'Updated Access', 'Successfully updated Task Access')();
    //             // sendNotification({
    //             //   to: [activeDao!],
    //             //   for: NotificationsEnums.NotificationFor.ADMIN,
    //             //   from: getMemberId(),
    //             //   origin: '/access/updateTask',
    //             //   by: NotificationsEnums.NotificationCreatedby.MEMBER,
    //             //   metadata: {
    //             //     id: activeDao!,
    //             //     extra: {
    //             //       header: 'Task Access Updated',
    //             //       body: `${
    //             //         store.getState().commonReducer.userName
    //             //       } updated task access for DAO`,
    //             //     },
    //             //     // id: paymentMock.payment_id,
    //             //   },
    //             //   type: NotificationsEnums.SocketEventsToService.GENERAL_NOTIFICATION,
    //             // });
    //             updateActivity({
    //                 dao_id: activeDao!,
    //                 member_id: getMemberId(),
    //                 project_id: '',
    //                 task_id: '',
    //                 discussion_id: '',
    //                 job_id: '',
    //                 payment_id: '',
    //                 bounty_id: '',
    //                 action_type: ActivityEnums.ActionType.TASK_COMMON_ACCESS_UPDATED,
    //                 visibility: ActivityEnums.Visibility.PUBLIC,
    //                 member: {
    //                     username: store.getState().commonReducer?.member?.data.username || '',
    //                     profile_picture:
    //                         store.getState().commonReducer?.member?.data.profile_picture || '',
    //                 },
    //                 dao: {
    //                     dao_name: store.getState().commonReducer?.activeDaoName || '',
    //                     profile_picture: store.getState().commonReducer?.profilePicture || '',
    //                 },
    //                 project: {
    //                     project_name: '',
    //                 },
    //                 task: {
    //                     task_name: '',
    //                 },
    //                 action: {
    //                     message: '',
    //                 },
    //                 metadata: {},
    //             });
    //             console.log(res);
    //         })
    //         .catch((err) => {
    //             toast(
    //                 'Failure',
    //                 5000,
    //                 'Unable to update access',
    //                 'There was an error while updating access. Please refresh the page and try again'
    //             )();
    //             console.log(err);
    //         });
    // };

    // const handleSaveView = () => {
    //     updateAccess({
    //         access: {
    //             dao_id: activeDao!,
    //             roles: formData.view.roles,
    //             members: formData.view.members.map((member) => member.member_id),
    //             access: AccessEnums.AccessType.VIEW,
    //         },
    //     })
    //         .unwrap()
    //         .then((res) => {
    //             toast('Success', 5000, 'Updated Access', 'Successfully updated View Access')();
    //             // sendNotification({
    //             //   to: [activeDao!],
    //             //   for: NotificationsEnums.NotificationFor.ADMIN,
    //             //   from: getMemberId(),
    //             //   origin: '/access/updateView',
    //             //   by: NotificationsEnums.NotificationCreatedby.MEMBER,
    //             //   metadata: {
    //             //     id: activeDao!,
    //             //     extra: {
    //             //       header: 'View Access Updated',
    //             //       body: `${
    //             //         store.getState().commonReducer.userName
    //             //       } updated view access for DAO`,
    //             //     },
    //             //     // id: paymentMock.payment_id,
    //             //   },
    //             //   type: NotificationsEnums.SocketEventsToService.GENERAL_NOTIFICATION,
    //             // });
    //             updateActivity({
    //                 dao_id: activeDao!,
    //                 member_id: getMemberId(),
    //                 project_id: '',
    //                 task_id: '',
    //                 discussion_id: '',
    //                 job_id: '',
    //                 payment_id: '',
    //                 bounty_id: '',
    //                 action_type: ActivityEnums.ActionType.VIEW_COMMON_ACCESS_UPDATED,
    //                 visibility: ActivityEnums.Visibility.PUBLIC,
    //                 member: {
    //                     username: store.getState().commonReducer?.member?.data.username || '',
    //                     profile_picture:
    //                         store.getState().commonReducer?.member?.data.profile_picture || '',
    //                 },
    //                 dao: {
    //                     dao_name: store.getState().commonReducer?.activeDaoName || '',
    //                     profile_picture: store.getState().commonReducer?.profilePicture || '',
    //                 },
    //                 project: {
    //                     project_name: '',
    //                 },
    //                 task: {
    //                     task_name: '',
    //                 },
    //                 action: {
    //                     message: '',
    //                 },
    //                 metadata: {},
    //             });
    //             console.log(res);
    //         })
    //         .catch((err) => {
    //             toast(
    //                 'Failure',
    //                 5000,
    //                 'Unable to update access',
    //                 'There was an error while updating access. Please refresh the page and try again'
    //             )();
    //             console.log(err);
    //         });
    // };

    const handleSave = () => {
        updateAllAccess({
            accesses: [
                {
                    dao_id: activeDao!,
                    roles: formData.view.roles,
                    members: formData.view.members.map((member) => member.member_id),
                    access: AccessEnums.AccessType.VIEW,
                },
                {
                    dao_id: activeDao!,
                    roles: formData.task.roles,
                    members: formData.task.members.map((res) => res.member_id),
                    access: AccessEnums.AccessType.CREATE_TASK,
                },
                {
                    dao_id: activeDao!,
                    roles: formData.project.roles,
                    members: formData.project.members.map((member) => member.member_id),
                    access: AccessEnums.AccessType.MANAGE_PROJECT,
                },
                {
                    dao_id: activeDao!,
                    roles: formData.payment.roles,
                    members: formData.payment.members.map((member) => member.member_id),
                    access: AccessEnums.AccessType.MANAGE_PAYMENT,
                },
                {
                    dao_id: activeDao!,
                    roles: formData.job.roles,
                    members: formData.job.members.map((member) => member.member_id),
                    access: AccessEnums.AccessType.MANAGE_JOB,
                },
                {
                    dao_id: activeDao!,
                    roles: formData.dao.roles,
                    members: formData.dao.members.map((member) => member.member_id),
                    access: AccessEnums.AccessType.MANAGE_DAO,
                },
            ],
        })
            .unwrap()
            .then((res) => {
                toast('Success', 5000, 'Access updated successfully', '')();
                updateActivity({
                    dao_id: activeDao!,
                    member_id: getMemberId(),
                    project_id: '',
                    task_id: '',
                    discussion_id: '',
                    job_id: '',
                    payment_id: '',
                    bounty_id: '',
                    action_type: ActivityEnums.ActionType.ACCESS_UPDATED,
                    visibility: ActivityEnums.Visibility.PUBLIC,
                    member: {
                        username: store.getState().commonReducer?.member?.data.username || '',
                        profile_picture:
                            store.getState().commonReducer?.member?.data.profile_picture || '',
                    },
                    dao: {
                        dao_name: store.getState().commonReducer?.activeDaoName || '',
                        profile_picture: store.getState().commonReducer?.profilePicture || '',
                    },
                    project: {
                        project_name: '',
                    },
                    task: {
                        task_name: '',
                    },
                    action: {
                        message: '',
                    },
                    metadata: {},
                });
            })
            .catch((err) => {
                toast('Failure', 5000, 'Failed to update access', '')();
            });
    };

    return (
        <SettingsLayout
            routes={getSettingsRoutes}
            breadcrumbsComp={
                <Button
                    color="green"
                    className={styles.saveBtn}
                    onClick={handleSave}
                    disabled={formData.view.roles.length === 0 || !access}
                    data-analytics-click="save_view_button"
                >
                    <span>Save</span>
                </Button>
            }
        >
            <React.Suspense fallback={<Loader />}>
                {load ? (
                    <ul className={styles.root} data-analytics-parent="access_management">
                        <SettingsItem
                            title="DAO Management"
                            description="Members granted this permission have the authority to edit DAO profile and edit the below mentioned."
                            children={
                                <>
                                    <div className={styles.item}>
                                        <SelectRole
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="dao"
                                            formData={formData}
                                        />
                                    </div>
                                    <div className={styles.item}>
                                        <SelectMembers
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="dao"
                                            formData={formData}
                                        />
                                    </div>
                                </>
                            }
                        />

                        <SettingsItem
                            title="Project Management"
                            description="Members granted this permission have the authority to edit everything inside Projects."
                            children={
                                <>
                                    <div className={styles.item}>
                                        <SelectRole
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="project"
                                            formData={formData}
                                        />
                                    </div>
                                    <div className={styles.item}>
                                        <SelectMembers
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="project"
                                            formData={formData}
                                        />
                                    </div>
                                </>
                            }
                        />

                        <SettingsItem
                            title="Payments Management"
                            description="All members having payment management access will be able to make all the changes related to payments."
                            children={
                                <>
                                    <div className={styles.item}>
                                            <SelectRole
                                                roles={roles || []}
                                                setFormData={setFormData}
                                                id="payment"
                                                formData={formData}
                                            />
                                        </div>
                                        <div className={styles.item}>
                                            <SelectMembers
                                                roles={roles || []}
                                                setFormData={setFormData}
                                                id="payment"
                                                formData={formData}
                                            />
                                        </div>
                                </>
                            }
                        />

                        <SettingsItem
                            title="Jobs & Bounty Management"
                            description="All members with jobs & bounty management access will be able to make all the changes related to jobs & bounty management."
                            children={
                                <>
                                    <div className={styles.item}>
                                        <SelectRole
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="job"
                                            formData={formData}
                                        />
                                    </div>
                                    <div className={styles.item}>
                                        <SelectMembers
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="job"
                                            formData={formData}
                                        />
                                    </div>
                                </>
                            }
                        />

                        <SettingsItem
                            title="Only View Access"
                            description="All the members with only view access wont be able to make any changes on the platform. All new members will be in only view access by default"
                            children={
                                <>
                                    <div className={styles.item}>
                                        <SelectRole
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="view"
                                            formData={formData}
                                        />
                                    </div>
                                    <div className={styles.item}>
                                        <SelectMembers
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="view"
                                            formData={formData}
                                        />
                                    </div>
                                </>
                            }
                        />

                        {/* <SettingsItem
                            title="Create Task"
                            description="???"
                            children={
                                <>
                                    <div className={styles.item}>
                                        <SelectRole
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="task"
                                            formData={formData}
                                        />
                                    </div>
                                    <div className={styles.item}>
                                        <SelectMembers
                                            roles={roles || []}
                                            setFormData={setFormData}
                                            id="task"
                                            formData={formData}
                                        />
                                    </div>
                                </>
                            }
                        /> */}
                        {/* <AccessManagmentItem title="Manage DAO">
                        <SelectRole
                            roles={roles || []}
                            setFormData={setFormData}
                            id="dao"
                            formData={formData}
                        />
                        <SelectMembers
                            roles={roles || []}
                            setFormData={setFormData}
                            id="dao"
                            formData={formData}
                        />
                    </AccessManagmentItem> */}
                        {/* <li className={styles.controls}>
                        <Button
                            color="green"
                            className={styles.saveBtn}
                            onClick={handleSaveDao}
                            disabled={formData.dao.roles.length === 0 || !access}
                        >
                            <span>Save</span>
                        </Button>
                    </li> */}
                        {/* <AccessManagmentItem title="Manage project" className={styles.irow}>
                        <SelectRole
                            roles={roles || []}
                            setFormData={setFormData}
                            id="project"
                            formData={formData}
                        />
                        <SelectMembers
                            roles={roles || []}
                            setFormData={setFormData}
                            id="project"
                            formData={formData}
                        />
                    </AccessManagmentItem> */}
                        {/* <li className={styles.controls}>
                        <Button
                            color="green"
                            className={styles.saveBtn}
                            onClick={handleSaveProject}
                            disabled={formData.project.roles.length === 0 || !access}
                        >
                            <span>Save</span>
                        </Button>
                    </li> */}
                        {/* <AccessManagmentItem title="Create Task" className={styles.irow}>
                        <SelectRole
                            roles={roles || []}
                            setFormData={setFormData}
                            id="task"
                            formData={formData}
                        />
                        <SelectMembers
                            roles={roles || []}
                            setFormData={setFormData}
                            id="task"
                            formData={formData}
                        />
                    </AccessManagmentItem> */}
                        {/* <li className={styles.controls}>
                        <Button
                            color="green"
                            className={styles.saveBtn}
                            onClick={handleSaveTask}
                            disabled={formData.task.roles.length === 0 || !access}
                        >
                            <span>Save</span>
                        </Button>
                    </li> */}
                        {/* <AccessManagmentItem title="View" className={styles.irow}>
                        <SelectRole
                            roles={roles || []}
                            setFormData={setFormData}
                            id="view"
                            formData={formData}
                        />
                        <SelectMembers
                            roles={roles || []}
                            setFormData={setFormData}
                            id="view"
                            formData={formData}
                        />
                    </AccessManagmentItem> */}
                        {/* <li className={styles.controls}>
                        <Button
                            color="green"
                            className={styles.saveBtn}
                            onClick={handleSave}
                            disabled={formData.view.roles.length === 0 || !access}
                            data-analytics-click="save_view_button"
                        >
                            <span>Save</span>
                        </Button>
                    </li> */}
                    </ul>
                ) : (
                    <Loader />
                )}
            </React.Suspense>
        </SettingsLayout>
    );
};

export default AccessManagment;
