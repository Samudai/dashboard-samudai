import { useParams } from 'react-router-dom';
import {
    ActivityEnums,
    ProjectResponse,
} from '@samudai_xyz/gateway-consumer-types';
import { useCreateTaskMutation } from 'store/services/projects/totalProjects';
import store from 'store/store';
import { updateActivity } from 'utils/activity/updateActivity';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';

interface Inputs {
    title: string;
    columnId: number;
    position: number;
}

export const useCreateTask = () => {
    const [createTask] = useCreateTaskMutation();
    const { daoid, projectId } = useParams<{
        daoid: string;
        projectId: string;
    }>();

    const onSubmit = async (inputs: Inputs, project: ProjectResponse) => {
        if (!inputs.title)
            return toast('Failure', 5000, 'Invalid Title', 'Title cannot be empty')();

        const localData = localStorage.getItem('signUp');
        const parsedData = JSON.parse(localData!);
        const member_id = parsedData.member_id;

        const payload = {
            task: {
                project_id: project.project_id!,
                title: inputs.title,
                created_by: member_id as string,
                poc_member_id: member_id as string,
                col: inputs.columnId,
                position: inputs.position,
            },
        };

        localStorage.setItem('_projectid', project.project_id!);

        try {
            return createTask(payload)
                .unwrap()
                .then((res) => {
                    toast('Success', 5000, 'Task added succesfukky', '')();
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
                        visibility: project.visibility!,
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
            toast('Failure', 5000, 'Failed to add task', '')();
        }
    };

    return {
        onSubmit,
    };
};
