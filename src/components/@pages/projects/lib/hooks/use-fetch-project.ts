import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { selectActiveDao } from 'store/features/common/slice';
import { useGetProjectByIdQuery } from 'store/services/projects/totalProjects';
import { useTypedSelector } from 'hooks/useStore';

export const useFetchProject = () => {
    const activeDAO = useTypedSelector(selectActiveDao);

    const { daoid, projectId } = useParams<{
        projectId: string;
        daoid: string;
    }>();

    localStorage.setItem('_projectId', projectId!);

    const {
        data: projectData,
        isSuccess,
        isFetching,
        isLoading
    } = useGetProjectByIdQuery(projectId!, {
        skip: !daoid || !projectId || !activeDAO
    });

    useEffect(() => {
        localStorage.removeItem('_projectId');
    });

    return {
        projectData: projectData?.data,
        isLoading,
        isSuccess,
        isFetching
    };
};
