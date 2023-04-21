import React, { useEffect, useMemo, useState } from 'react';
import { Task, TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import { useLazyGetTaskDetailsQuery } from 'store/services/projects/tasks';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import { IMember } from 'utils/types/User';
import { PayoutItem } from './components';
import css from './projects-payout.module.scss';

interface ProjectsPayoutProps {
    data: Task;
    onClose?: () => void;
}

export interface ITransaction {
    id: string;
    provider: string;
    currency: string;
    ammount: string | number;
}

export interface IPayout {
    id: string;
    task_id?: string;
    subtask_id?: string;
    receiver: IMember;
    payout: ITransaction[];
}

export const ProjectsPayout: React.FC<ProjectsPayoutProps> = ({ data, onClose }) => {
    const [payoutList, setPayoutList] = useState<IPayout[]>([]);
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

    useEffect(() => {
        fetchTask();
    }, []);

    const contributors = useMemo(() => {
        if (!taskData.assignees) return [];
        return taskData.assignees.filter(
            (c) => payoutList.findIndex((f) => f.receiver.member_id === c.member_id) === -1
        );
    }, [taskData.assignees, payoutList]);

    const totalPayout = useMemo(() => {
        const total: Record<string, number> = {};

        for(let { payout } of payoutList) {
            for(let { currency, ammount } of payout) {
                if(!+ammount) continue;
                total[currency] = total[currency] ? total[currency] + +ammount : +ammount;
            }
        }

        return Object.entries(total);
    }, [payoutList]);

    return (
        <Popup className={css.payout}>
            <div className={css.payout_head}>
                <h2 className={css.payout_title}>Setup a Payout</h2>
                <CloseButton className={css.payout_closeBtn} onClick={onClose} />
            </div>
            <div className={css.payout_content}>
                <h3 className={css.payout_content_title}>Task</h3>
                <ul className={css.payout_content_list}>
                    <li className={css.payout_content_item}>
                        <PayoutItem
                            title={taskData.title}
                            contributors={contributors}
                            payoutList={payoutList}
                            onChangePayout={setPayoutList}
                        />
                    </li>
                </ul>
                <h3 className={css.payout_content_title}>Sub Task</h3>
            </div>
            <div className={css.payout_total}>
                <h3 className={css.payout_content_title}>Total Payout</h3>
                {totalPayout.length === 0 && (
                    <div className={css.payout_total_row}>
                        <p>Total Payout</p>
                        <p>----</p>
                    </div>
                )}
                {totalPayout.length > 0 && totalPayout.map(([currency, count]) => (
                    <div className={css.payout_total_row}>
                        <p>{currency} Payout</p>
                        <p>{count}</p>
                    </div>
                ))}
            </div>
            <div className={css.payout_controls}>
                <Button className={css.payout_confirmBtn} color="green">
                    <span>Confirm Payout</span>
                </Button>
            </div>
        </Popup>
    );
};
