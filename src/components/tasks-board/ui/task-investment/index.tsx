import React from 'react';
import { Task } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { ProjectOption } from 'components/@pages/projects/types';
import MultiSelect from 'components/multi-select';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import ProjectProgress from 'ui/project-progress';
import css from '../task/task.module.scss';

interface TaskInvestmentProps {
    data: Task;
    handleOpen: (payload?: any) => void;
}

export const TaskInvestment: React.FC<TaskInvestmentProps> = ({ data, handleOpen }) => {
    const handleClick = (ev: React.MouseEvent<HTMLDivElement>) => {
        let target = ev.target as HTMLDivElement;
        if (target.closest('button')) return;
        handleOpen(data.mongo_object);
    };

    return (
        <div className={clsx(css.card)} onClick={handleClick}>
            <h3 className={clsx(css.card_title, css.card_title_investment)}>{data.title}</h3>
        </div>
    );
};
