import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    ActivityEnums,
    NotificationsEnums,
    ProjectResponse,
    Provider,
} from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import { useCreateTaskMutation } from 'store/services/projects/totalProjects';
import store from 'store/store';
import { updateActivity } from 'utils/activity/updateActivity';
import sendNotification from 'utils/notification/sendNotification';
import { toast } from 'utils/toast';
import { IMember } from 'utils/types/User';
import { getMemberId } from 'utils/utils';

interface Inputs {
    title: string;
    deadline?: string;
    description: string;
    columnId: number;
    contributors: string[];
}

interface ProviderType {
    id: string;
    provider: Provider;
    receiver_address: string;
    payout_amount: number;
    payout_currency: string;
    safe_address: string;
    token_address: string;
    user: IMember;
}

export const useCreateTask = () => {
    const [providerList, setProviderList] = useState<ProviderType[]>([]);
    const [selectedPr, setSelectedPr] = useState<any>({});
    const [createTask] = useCreateTaskMutation();
    const { daoid, projectId } = useParams<{
        daoid: string;
        projectId: string;
    }>();

    const onSubmit = async (inputs: Inputs, project: ProjectResponse) => {
        if (!inputs.title)
            return toast('Failure', 5000, 'Invalid Title', 'Title cannot be empty')();

        if (
            !!inputs.deadline &&
            project.end_date &&
            dayjs(inputs.deadline).isAfter(dayjs(project?.end_date))
        ) {
            return toast(
                'Failure',
                5000,
                'Invalid Deadline',
                'Deadline cannot be after the project end date'
            )();
        }

        if (
            !!inputs.deadline &&
            project?.end_date &&
            dayjs(inputs.deadline).isBefore(dayjs(project?.start_date))
        ) {
            return toast(
                'Failure',
                5000,
                'Invalid Deadline',
                'Deadline cannot be before the project start date'
            )();
        }

        const localData = localStorage.getItem('signUp');
        const parsedData = JSON.parse(localData!);
        const member_id = parsedData.member_id;

        const payout = providerList.map((item) => {
            return {
                id: item.id,
                name: item?.user.name,
                provider: item.provider,
                payout_amount: Number(item.payout_amount),
                receiver_address: item.receiver_address,
                payout_currency: item.payout_currency || 'ETH',
                safe_address: item.provider.address,
                token_address: item.token_address ? item.token_address : undefined,
                completed: false,
            };
        });

        const date = dayjs(inputs.deadline)?.isBefore(dayjs())
            ? undefined
            : dayjs(inputs.deadline)?.toISOString();

        const payload = {
            task: {
                project_id: project.project_id!,
                title: inputs.title,
                deadline: date,
                description: inputs.description,
                created_by: member_id as string,
                poc_member_id: member_id as string,
                col: inputs.columnId,
                position: 65536,
                payout: payout,
                assignee_member: inputs.contributors,
                github_pr: {
                    id: selectedPr.id,
                    html_url: selectedPr.html_url,
                    state: selectedPr.state,
                    title: selectedPr.title,
                },
            },
        };

        console.log(payload)

        localStorage.setItem('_projectid', project.project_id!);

        try {
            return createTask(payload)
                .unwrap()
                .then((res) => {
                    sendNotification({
                        to: payload.task.assignee_member,
                        for: NotificationsEnums.NotificationFor.MEMBER,
                        from: member_id,
                        origin: inputs.title,
                        by: NotificationsEnums.NotificationCreatedby.MEMBER,
                        metadata: {
                            id: res?.data!.task_id!,
                            // id: paymentMock.payment_id,
                        },
                        type: NotificationsEnums.SocketEventsToService.ADDED_TO_TASK,
                    });
                    updateActivity({
                        dao_id: daoid!,
                        member_id: getMemberId(),
                        project_id: projectId === 'me' ? project.project_id! : projectId,
                        task_id: res.data?.task_id!,
                        discussion_id: '',
                        job_id: '',
                        payment_id: '',
                        bounty_id: '',
                        action_type: ActivityEnums.ActionType.TASK_CREATED,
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
                            project_name: project?.title ? project.title : '',
                        },
                        task: {
                            task_name: inputs.title,
                        },
                        action: {
                            message: '',
                        },
                        metadata: {
                            id: res?.data!.task_id!,
                            title: inputs.title,
                        },
                    });
                })
                .finally(() => {
                    localStorage.removeItem('_projectid');
                });
        } catch (error) {
            toast('Failure', 5000, 'Task Creation Failed', '')();
        }
    };

    return {
        onSubmit,
    };
};
