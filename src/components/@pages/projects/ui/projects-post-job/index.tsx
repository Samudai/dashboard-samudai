import React, { useEffect, useMemo, useState } from 'react';
import { Task, TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import { v4 as uuidv4 } from 'uuid';
import { useLazyGetTaskDetailsQuery } from 'store/services/projects/tasks';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import { JobCard } from './components';
import css from './projects-post-job.module.scss';

interface ProjectsPostJobProps {
    data: Task;
    onClose: () => void;
}

export interface ITaskPayout {
    id: string;
    provider: string;
    currency: string;
    ammount: string | number;
}

export interface ITaskJob {
    id: string;
    type: 'Task' | 'Bounties';
    skills: string[];
    count_winners: number;
    payouts: ITaskPayout[];
}

const getDefaultJob = (): ITaskJob => ({
    id: uuidv4(),
    type: 'Task',
    skills: [],
    count_winners: 0,
    payouts: [],
});

export const ProjectsPostJob: React.FC<ProjectsPostJobProps> = ({ data, onClose }) => {
    const [jobs, setJobs] = useState<ITaskJob[]>([getDefaultJob()]);
    const [taskData, setTaskData] = useState<TaskResponse>(data!);
    const [getDetails] = useLazyGetTaskDetailsQuery();

    const fetchTask = async () => {
        localStorage.setItem('_taskid', data.task_id!);
        localStorage.setItem('_projectid', data.project_id!);

        getDetails(data?.task_id!)
            .unwrap()
            .then((res) => {
                setTaskData({
                    ...taskData,
                    assignees: res?.data?.assignees || [],
                    payout: res?.data?.payout || [],
                    subtasks: res?.data?.subtasks || [],
                });
            })
            .finally(() => {
                localStorage.removeItem('_taskid');
                localStorage.removeItem('_projectid');
            });
    };

    const onChangeJob = (job: ITaskJob) => {
        setJobs(jobs.map((oldJob) => (oldJob.id === job.id ? job : oldJob)));
    };

    useEffect(() => {
        fetchTask();
    }, []);

    const totalPayout = useMemo(() => {
        const total: Record<string, number> = {};

        for (let { payouts } of jobs) {
            for (let { currency, ammount } of payouts) {
                if (!+ammount) continue;
                total[currency] = total[currency] ? total[currency] + +ammount : +ammount;
            }
        }

        return Object.entries(total);
    }, [jobs]);

    return (
        <Popup className={css.creator}>
            <div className={css.creator_head}>
                <h2 className={css.creator_title}>Setup a Payout</h2>
                <CloseButton className={css.creator_closeBtn} onClick={onClose} />
            </div>
            <div className={css.creator_content}>
                <h3 className={css.creator_content_title}>Task</h3>
                <ul className={css.creator_content_list}>
                    <JobCard title={taskData.title} data={jobs[0]} onChange={onChangeJob} />
                </ul>
                <h3 className={css.creator_content_title}>Sub Task</h3>
            </div>
            <div className={css.creator_total}>
                <h3 className={css.creator_content_title}>Total Payout</h3>
                {totalPayout.length === 0 && (
                    <div className={css.creator_total_row}>
                        <p>Total Payout</p>
                        <p>----</p>
                    </div>
                )}
                {totalPayout.length > 0 &&
                    totalPayout.map(([currency, count]) => (
                        <div className={css.creator_total_row}>
                            <p>{currency} Payout</p>
                            <p>{count}</p>
                        </div>
                    ))}
            </div>
            <div className={css.creator_controls}>
                <Button className={css.creator_confirmBtn} color="green">
                    <span>Post Jobs</span>
                </Button>
            </div>
        </Popup>
    );
};
