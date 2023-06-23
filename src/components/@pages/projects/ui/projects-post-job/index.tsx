import React, { useEffect, useMemo, useState } from 'react';
import { BountyResponse, OpportunityResponse, Task, TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types';
import { v4 as uuidv4 } from 'uuid';
import { useLazyGetTaskDetailsQuery } from 'store/services/projects/tasks';
import Popup from 'components/@popups/components/Popup/Popup';
import CloseButton from 'ui/@buttons/Close/Close';
import { JobCard } from './components';
import css from './projects-post-job.module.scss';
import { PayoutCurrency } from 'components/payout/types';

interface ProjectsPostJobProps {
    data: Task;
    onClose: () => void;
    opportunity?: OpportunityResponse;
    bounty?: BountyResponse;
}

export interface ITaskPayout {
    providerId?: string;
    provider: Provider;
    currency: PayoutCurrency;
    amount: string | number;
}

export interface ITaskJob {
    id: string;
    type: 'Task' | 'Bounties';
    skills: string[];
    payouts: ITaskPayout[];
}

const getDefaultJob = (): ITaskJob => ({
    id: uuidv4(),
    type: 'Task',
    skills: [],
    payouts: [],
});

export const ProjectsPostJob: React.FC<ProjectsPostJobProps> = ({ data, onClose, opportunity, bounty }) => {
    const [jobs, setJobs] = useState<ITaskJob[]>([getDefaultJob()]);
    const [taskData, setTaskData] = useState<TaskResponse>(data!);
    const [getDetails] = useLazyGetTaskDetailsQuery();
    const [isEdit, setIsEdit] = useState(true);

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

    useEffect(() => {
        if (opportunity) {
            setJobs([{
                id: opportunity.job_id,
                type: 'Task',
                skills: opportunity.skills,
                payouts: opportunity?.payout?.map(item => ({
                    amount: String(item.payout_amount),
                    currency: item.payout_currency,
                    provider: {} as Provider,
                    providerId: item.provider_id,
                })) || []
            }]);
            setIsEdit(false);
        } else if (bounty) {
            setJobs([{
                id: bounty.bounty_id,
                type: 'Bounties',
                skills: bounty?.skills || [],
                payouts: bounty?.payout?.map(item => ({
                    amount: String(item.payout_amount),
                    currency: item.payout_currency,
                    provider: {} as Provider,
                    providerId: item.provider_id,
                })) || []
            }]);
            setIsEdit(false);
        }
    }, [opportunity, bounty])

    const totalPayout = useMemo(() => {
        const total: Record<string, number> = {};

        for (let { payouts } of jobs) {
            for (let { currency, amount } of payouts) {
                if (!+amount) continue;
                total[currency.name] = total[amount] ? total[currency.name] + +amount : +amount;
            }
        }

        return Object.entries(total);
    }, [jobs]);

    return (
        <Popup className={css.creator} dataParentId="post_as_job_sidebar">
            <div className={css.creator_head}>
                <h2 className={css.creator_title}>Post a Job</h2>
                <CloseButton className={css.creator_closeBtn} onClick={onClose} />
            </div>
            <div className={css.creator_content}>
                <h3 className={css.title}>Task</h3>
                <ul className={css.creator_content_list}>
                    <JobCard 
                        taskData={taskData} 
                        data={jobs[0]} 
                        onChange={onChangeJob}
                        edit={isEdit}
                    />
                </ul>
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
            {/* <div className={css.creator_controls}>
                <Button className={css.creator_confirmBtn} color="green">
                    <span>Post Jobs</span>
                </Button>
            </div> */}
        </Popup>
    );
};
