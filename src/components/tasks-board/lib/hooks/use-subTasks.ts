import { useEffect, useState } from "react";
import { ActivityEnums, SubTask, SubTaskResponse } from "@samudai_xyz/gateway-consumer-types";
import { 
	useCreateSubTaskMutation,
	useGetSubTasksByProjectIdQuery,
	useUpdateSubTaskColumnMutation,
	useUpdateSubTaskRowMutation
} from "store/services/projects/totalProjects";
import { toast } from "utils/toast";
import { useParams } from "react-router-dom";
import { getMemberId } from 'utils/utils';
import { DropResult } from "react-beautiful-dnd";
import { useFetchProject } from "components/@pages/projects/lib/hooks/use-fetch-project";
import { updateActivity } from 'utils/activity/updateActivity';
import store from "store/store";

interface Inputs {
	title: string;
	taskId: string;
	columnId: number;
	position: number;
}

export const useSubTasks = (taskId: string) => {
	const [subTasks, setSubTasks] = useState<SubTaskResponse[]>([]);

	const { daoid, projectId } = useParams();
	const member_id = getMemberId();
	const { projectData } = useFetchProject();
	const { data: subTasksData, isLoading: firstLoading} = useGetSubTasksByProjectIdQuery(projectId!);
	const [createSubtask] = useCreateSubTaskMutation();
	const [updateColumn] = useUpdateSubTaskColumnMutation();
	const [updatePosition] = useUpdateSubTaskRowMutation();

	const getSubTasksByTaskId = (subTasks: SubTask[]) => {
		return subTasks.filter(subtask => subtask.task_id === taskId);
	}

	const fetchSubTasks = () => {
		const data = subTasksData?.data?.subtasks;
        setSubTasks(data ? getSubTasksByTaskId(data) : []);
    };

	const createSubTask = async (inputs: Inputs) => {
		if (!inputs.title)
				return toast('Failure', 5000, 'Invalid Title', 'Title cannot be empty')();

		const payload = {
				subtask: {
						project_id: projectId!,
						task_id: taskId,
						title: inputs.title,
						created_by: member_id as string,
						poc_member_id: member_id as string,
						col: inputs.columnId,
						position: inputs.position,
				},
		};

		try {
				return createSubtask(payload)
					.unwrap()
					.then((res) => {
						updateActivity({
							dao_id: daoid!,
							member_id: getMemberId(),
							project_id: projectId!,
							task_id: taskId,
							subtask_id: res.data?.subtask_id!,
							action_type: ActivityEnums.ActionType.SUBTASK_CREATED,
							visibility: projectData?.project.visibility!,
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
									project_name: projectData?.project.title!,
							},
							subtask: {
									subtask_name: inputs.title,
							},
							action: {
									message: '',
							},
							metadata: {
									id: res.data?.subtask_id!,
									title: inputs.title,
							},
						});
					});
		} catch (error) {
				toast('Failure', 5000, 'Sub-Task Creation Failed', '')();
		}
	};

	const updateSubTask = (newSubTask: SubTask, dropResult: DropResult) => {
		const oldSubTasks = subTasks.slice();
		const oldSubTask = oldSubTasks.find(subtask => subtask.task_id === newSubTask.task_id);
		const project = projectData?.project;
		if (!project) return;
		const columns = project.columns || [];
		const colNew = columns.find((col) => col.column_id === newSubTask.col);
		if (!colNew) return;

		setSubTasks((subtasks) =>
				subtasks.map((subtask) => (subtask.subtask_id === newSubTask.subtask_id ? newSubTask : subtask))
		);

		const checkCol = oldSubTask?.col === newSubTask.col;
		const checkPos = oldSubTask?.position === newSubTask.position;

		if (!checkCol) {
				updateColumn({
						subtaskId: newSubTask?.subtask_id!,
						col: colNew?.column_id,
						updated_by: member_id as string,
				})
						.unwrap()
						.catch(() => {
								setSubTasks(oldSubTasks);
						});
		};
		if (!checkPos) {
				updatePosition({
						subtaskId: newSubTask?.subtask_id!,
						position: newSubTask.position,
						updated_by: member_id as string,
				})
						.unwrap()
						.catch((err) => {
								setSubTasks(oldSubTasks);
						});
		};
	};

	useEffect(() => {
        fetchSubTasks();
    }, [taskId, subTasksData]);
    
	return {
		isLoading: firstLoading,
		subTasks,
		projectData,
		createSubTask,
		updateSubTask
	};
};
