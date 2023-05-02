import { useEffect, useState } from 'react';
import { DropResult } from 'react-beautiful-dnd';
import { useParams } from 'react-router-dom';
import {
    ActivityEnums,
    NotificationsEnums,
    ProjectEnums,
    Task,
} from '@samudai_xyz/gateway-consumer-types';
import { selectActiveDao } from 'store/features/common/slice';
import { updateInvestmentItem, updateItem } from 'store/features/jobs/slice';
import { useGetTaskForFormQuery } from 'store/services/projects/tasks';
import {
    useGetTasksByProjectIdQuery,
    useUpdateColumnsMutation,
    useUpdateInvestmentColumnsMutation,
    useUpdateInvestmentRowMutation,
    useUpdateRowMutation,
} from 'store/services/projects/totalProjects';
import store from 'store/store';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { useFetchProject } from 'components/@pages/projects/lib/hooks/use-fetch-project';
import { updateActivity } from 'utils/activity/updateActivity';
import sendNotification from 'utils/notification/sendNotification';
import { IMember } from 'utils/types/User';
import { getMemberId } from 'utils/utils';

export interface ITaskData extends Omit<Task, 'created_by'> {
    created_by: IMember;
}

export const useTasks = () => {
    const { projectData, isSuccess: projectSuccess, isLoading: projectLoading } = useFetchProject();
    const [updateInvestmentColumn] = useUpdateInvestmentColumnsMutation();
    const [updateInvestmentRow] = useUpdateInvestmentRowMutation();
    const [updateColumn] = useUpdateColumnsMutation();
    const [updateRow] = useUpdateRowMutation();
    const member_id = getMemberId();
    const dispatch = useTypedDispatch();

    const activeDAO = useTypedSelector(selectActiveDao);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [contributors, setContributors] = useState<IMember[]>([]);

    const { daoid, projectId } = useParams<{
        daoid: string;
        projectId: string;
    }>();

    const { data: taskData, isLoading: firstLoading } = useGetTasksByProjectIdQuery(projectId!, {
        skip:
            projectData?.project.project_type === ProjectEnums.ProjectType.INVESTMENT ||
            !daoid ||
            !projectId ||
            !activeDAO,
    });

    const { data: taskForFormData, isLoading: secondLoading } = useGetTaskForFormQuery(projectId!, {
        skip:
            !daoid ||
            !activeDAO ||
            !projectId ||
            projectData?.project?.project_type !== ProjectEnums.ProjectType.INVESTMENT,
    });

    const fetchTasks = () => {
        if (
            !!activeDAO &&
            projectSuccess &&
            projectData?.project?.project_type !== ProjectEnums.ProjectType.INVESTMENT
        ) {
            setTasks(taskData?.data || []);
            setContributors(taskData?.contributors || [])
        } else if(!!activeDAO && projectSuccess) {
            setTasks(taskForFormData?.data || []);
            setContributors(taskForFormData?.contributors || [])
        }
    };

    const updateTask = (newTask: Task, dropResult: DropResult) => {
        const oldTasks = tasks.slice();
        const oldTask = oldTasks.find(task => task.task_id === newTask.task_id);
        const project = projectData?.project;
        if (!project) return;
        const columns = project.columns || [];
        const colNew = columns.find((col) => col.column_id === newTask.col);
        if (!colNew) return;

        setTasks((tasks) =>
            tasks.map((task) => (task.task_id === newTask.task_id ? newTask : task))
        );

        const checkCol = oldTask?.col === newTask.col;
        const checkPos = oldTask?.position === newTask.position;

        if (project.project_type === 'investment') {
            if (!checkCol) {
                updateInvestmentColumn({
                    response_id: newTask?.response_id!,
                    col: colNew?.column_id,
                    updated_by: member_id,
                })
                    .unwrap()
                    .then((res) => {
                        dispatch(
                            updateInvestmentItem({
                                project_id: project.project_id!,
                                task: newTask,
                            })
                        );

                        if (newTask.col === columns.length - 1) {
                            sendNotification({
                                to: [newTask?.poc_member_id!],
                                for: NotificationsEnums.NotificationFor.MEMBER,
                                from: member_id,
                                origin: `projects/${newTask?.project_id}/updateInvestmentTask/${newTask?.response_id}`,
                                by: NotificationsEnums.NotificationCreatedby.MEMBER,
                                metadata: {
                                    id: newTask?.response_id!,
                                    // id: paymentMock.payment_id,
                                },
                                type: NotificationsEnums.SocketEventsToService.TASK_REVIEW,
                            });
                        }

                        if (newTask.col === columns.length) {
                            updateActivity({
                                dao_id: daoid!,
                                member_id: getMemberId(),
                                project_id: newTask.project_id!,
                                task_id: newTask.response_id!,
                                discussion_id: '',
                                job_id: '',
                                payment_id: '',
                                bounty_id: '',
                                action_type: ActivityEnums.ActionType.TASK_COMPLETED,
                                visibility: ActivityEnums.Visibility.PUBLIC,
                                member: {
                                    username:
                                        store.getState().commonReducer?.member?.data.username || '',
                                    profile_picture:
                                        store.getState().commonReducer?.member?.data
                                            .profile_picture || '',
                                },
                                dao: {
                                    dao_name: store.getState().commonReducer?.activeDaoName || '',
                                    profile_picture:
                                        store.getState().commonReducer?.profilePicture || '',
                                },
                                project: {
                                    project_name: '',
                                },
                                task: {
                                    task_name: newTask?.title!,
                                },
                                action: {
                                    message: '',
                                },
                                metadata: {
                                    id: newTask?.response_id!,
                                    title: newTask?.title!,
                                    from: dropResult.source?.droppableId!,
                                    to: dropResult.destination?.droppableId!,
                                },
                            });
                        }

                        updateActivity({
                            dao_id: daoid!,
                            member_id: getMemberId(),
                            project_id: newTask.project_id!,
                            task_id: newTask.response_id!,
                            discussion_id: '',
                            job_id: '',
                            payment_id: '',
                            bounty_id: '',
                            action_type: ActivityEnums.ActionType.TASK_UPDATED,
                            visibility: ActivityEnums.Visibility.PUBLIC,
                            member: {
                                username:
                                    store.getState().commonReducer?.member?.data.username || '',
                                profile_picture:
                                    store.getState().commonReducer?.member?.data.profile_picture ||
                                    '',
                            },
                            dao: {
                                dao_name: store.getState().commonReducer?.activeDaoName || '',
                                profile_picture:
                                    store.getState().commonReducer?.profilePicture || '',
                            },
                            project: {
                                project_name: '',
                            },
                            task: {
                                task_name: newTask?.title!,
                            },
                            action: {
                                message: '',
                            },
                            metadata: {
                                id: newTask?.response_id!,
                                title: newTask?.title!,
                                from: dropResult.source?.droppableId!,
                                to: dropResult.destination?.droppableId!,
                            },
                        });
                    })
                    .catch(() => {
                        setTasks(oldTasks);
                    });
            };
            if (!checkPos) {
                updateInvestmentRow({
                    taskResponsePosition: {
                        response_id: newTask?.response_id!,
                        updated_by: member_id,
                        position: newTask.position,
                        project_id: project.project_id!,
                    },
                })
                    .unwrap()
                    .then((res) => {
                        dispatch(
                            updateInvestmentItem({
                                project_id: project.project_id!,
                                task: newTask,
                            })
                        );
                    })
                    .catch(() => {
                        setTasks(oldTasks);
                    });
            };
        } else {
            if (!checkCol) {
                updateColumn({
                    task_id: newTask?.task_id!,
                    col: colNew?.column_id,
                    updated_by: member_id,
                })
                    .unwrap()
                    .then((res) => {
                        dispatch(
                            updateItem({
                                project_id: project.project_id!,
                                task: newTask,
                            })
                        );

                        if (colNew.column_id === columns.length - 1) {
                            sendNotification({
                                to: [newTask?.poc_member_id!],
                                for: NotificationsEnums.NotificationFor.MEMBER,
                                from: member_id,
                                origin: `projects/${newTask?.project_id}/updateTask/${newTask?.task_id}`,
                                by: NotificationsEnums.NotificationCreatedby.MEMBER,
                                metadata: {
                                    id: newTask?.task_id!,
                                    // id: paymentMock.payment_id,
                                },
                                type: NotificationsEnums.SocketEventsToService.TASK_REVIEW,
                            });
                        }

                        if (colNew.column_id === columns.length - 1) {
                            updateActivity({
                                dao_id: daoid!,
                                member_id: getMemberId(),
                                project_id: newTask.project_id!,
                                task_id: newTask.task_id!,
                                discussion_id: '',
                                job_id: '',
                                payment_id: '',
                                bounty_id: '',
                                action_type: ActivityEnums.ActionType.TASK_COMPLETED,
                                visibility: ActivityEnums.Visibility.PUBLIC,
                                member: {
                                    username:
                                        store.getState().commonReducer?.member?.data.username || '',
                                    profile_picture:
                                        store.getState().commonReducer?.member?.data
                                            .profile_picture || '',
                                },
                                dao: {
                                    dao_name: store.getState().commonReducer?.activeDaoName || '',
                                    profile_picture:
                                        store.getState().commonReducer?.profilePicture || '',
                                },
                                project: {
                                    project_name: '',
                                },
                                task: {
                                    task_name: newTask?.title!,
                                },
                                action: {
                                    message: '',
                                },
                                metadata: {
                                    id: newTask?.task_id!,
                                    title: newTask?.title!,
                                    from: dropResult.source?.droppableId!,
                                    to: dropResult.destination?.droppableId!,
                                },
                            });
                        }

                        updateActivity({
                            dao_id: daoid!,
                            member_id: getMemberId(),
                            project_id: newTask.project_id!,
                            task_id: newTask.task_id!,
                            discussion_id: '',
                            job_id: '',
                            payment_id: '',
                            bounty_id: '',
                            action_type: ActivityEnums.ActionType.TASK_UPDATED,
                            visibility: ActivityEnums.Visibility.PUBLIC,
                            member: {
                                username:
                                    store.getState().commonReducer?.member?.data.username || '',
                                profile_picture:
                                    store.getState().commonReducer?.member?.data.profile_picture ||
                                    '',
                            },
                            dao: {
                                dao_name: store.getState().commonReducer?.activeDaoName || '',
                                profile_picture:
                                    store.getState().commonReducer?.profilePicture || '',
                            },
                            project: {
                                project_name: '',
                            },
                            task: {
                                task_name: newTask?.title!,
                            },
                            action: {
                                message: '',
                            },
                            metadata: {
                                id: newTask?.task_id!,
                                title: newTask?.title!,
                                from: dropResult.source?.droppableId!,
                                to: dropResult.destination?.droppableId!,
                            },
                        });
                    })
                    .catch(() => {
                        setTasks(oldTasks);
                    });
            };
            if (!checkPos) {
                updateRow({
                    task_id: newTask?.task_id!,
                    updated_by: member_id,
                    position: newTask.position,
                    project_id: project.project_id!,
                })
                    .unwrap()
                    .then((res) => {
                        dispatch(
                            updateItem({
                                project_id: project.project_id!,
                                task: newTask,
                            })
                        );
                    })
                    .catch((err) => {
                        setTasks(oldTasks);
                    });
            };
        };
    };

    useEffect(() => {
        fetchTasks();
    }, [daoid, projectId, taskData, taskForFormData, activeDAO, projectData]);

    return {
        isLoading: firstLoading || secondLoading || projectLoading,
        updateTask,
        contributors,
        projectData,
        tasks,
    };
};
