
import { useParams } from 'react-router-dom';
import { useFetchProject } from 'components/@pages/projects/lib/hooks/use-fetch-project';
import { selectActiveDao } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import { ProjectEnums, Task } from '@samudai_xyz/gateway-consumer-types';
import { useGetTasksByProjectIdQuery } from 'store/services/projects/totalProjects';
import { useGetTaskForFormQuery } from 'store/services/projects/tasks';
import { useState, useEffect } from 'react';

export const useTasks = () => {
    const { 
        projectData, isSuccess: projectSuccess,
        isLoading: projectLoading 
    } = useFetchProject()
    
    const activeDAO = useTypedSelector(selectActiveDao);
    const [tasks, setTasks] = useState<Task[]>([]);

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

    const updateTasks = () => {
        if (
            !!activeDAO &&
            projectSuccess &&
            projectData?.project?.project_type !== ProjectEnums.ProjectType.INVESTMENT
        ) {
            setTasks(taskData?.data || []);
        } else {
            setTasks(taskForFormData?.data || []);
        }
    }

    useEffect(() => {
        updateTasks();
    }, [daoid, projectId, taskData, taskForFormData, activeDAO]);

    console.log(
        projectData,
        tasks
    )

    return {
        isLoading: firstLoading || secondLoading || projectLoading,
        projectData,
        tasks,
    }
}