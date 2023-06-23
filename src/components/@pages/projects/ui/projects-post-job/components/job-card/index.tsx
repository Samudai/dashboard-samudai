import React, { useEffect, useMemo, useState } from 'react';

import { ITaskJob, ITaskPayout } from '../..';
import { ProjectsAccordeon } from '../../../projects-accordeon';
import clsx from 'clsx';
import { ArrowDownIcon } from 'components/editor/ui/icons';
import MultiSelect from 'components/multi-select';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import PlusIcon from 'ui/SVG/PlusIcon';
import { CloneObject } from 'utils/clone-object';
import css from './job-card.module.scss';
import { Provider, TaskResponse, NotificationsEnums, AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { Payout } from './payout';
import { useParams } from 'react-router-dom';
import { JobsEnums } from '@samudai_xyz/gateway-consumer-types';
import { getMemberId } from 'utils/utils';
import { BountyRequest, OpportunityRequest } from 'store/services/jobs/model';
import { useCreateOpportunityMutation, useCreateBountyMutation } from 'store/services/jobs/totalJobs';
import { toast } from 'utils/toast';
import sendNotification from 'utils/notification/sendNotification';
import Sprite from 'components/sprite';
import SetupWallet from 'components/@pages/payments/SetupWallet';
import { useTypedSelector } from 'hooks/useStore';
import { selectAccess } from 'store/features/common/slice';

interface JobCardProps {
    data: ITaskJob;
    taskData: TaskResponse;
    onChange: (job: ITaskJob) => void;
    edit?: boolean;
}

export const indexes = [
    'First',
    'Second',
    'Third',
    'Fourth',
    'Fifth',
    'Sixth',
    'Seventh',
    'Eighth',
    'Ninth',
    'Tenth',
];

const createPayout = (): ITaskPayout => ({
    amount: '',
    currency: {
        currency: '',
        symbol: '',
        balance: '',
        token_address: '',
        name: '',
        decimal: 0,
        logo_uri: '',
    },
    provider: {} as Provider,
});

export const JobCard: React.FC<JobCardProps> = ({ taskData, data, onChange, edit = true }) => {
    const [localData, setLocalData] = useState<ITaskJob>(CloneObject(data));
    const [countWinners, setCountWinners] = useState<number>(1);
    const [countContributors, setCountContributors] = useState<number>(1);
    const [payoutIndex, setPayoutIndex] = useState(0);
    const [isEdit, setIdEdit] = useState(edit);

    const { daoid, projectId } = useParams();
    const [createOpportunity] = useCreateOpportunityMutation();
    const [createBounty] = useCreateBountyMutation();
    const member_id = getMemberId();
    const daoAccess = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;

    const onChangeWinners = (ev: React.ChangeEvent<HTMLInputElement>) => {
        let value = +ev.target.value.replaceAll(/\D+/g, '');
        if (value > 10) {
            setCountWinners(10);
        } else {
            setCountWinners(value);
        }
    };

    const onChangeContributors = (ev: React.ChangeEvent<HTMLInputElement>) => {
        let value = +ev.target.value.replaceAll(/\D+/g, '');
        if (value > 5) {
            setCountContributors(5);
        } else {
            setCountContributors(value);
        }
    };

    const onChangeType = (type: 'Task' | 'Bounties') => {
        setLocalData({
            ...data,
            type,
        });
        setPayoutIndex(0);
    };

    const onPrevIndex = () => {
        setPayoutIndex(Math.max(0, payoutIndex - 1));
    };

    const onNextIndex = () => {
        setPayoutIndex(Math.min(localData.payouts.length - 1, payoutIndex + 1));
    };

    const onChangePayout = (payout: ITaskPayout, key: number) => {
        if (localData.type === 'Task') {
            setLocalData({
                ...localData,
                payouts: localData.payouts.map((item, index) => (index === key ? payout : item)),
            });
        } else {
            setLocalData({
                ...localData,
                payouts: localData.payouts.map((item, index) => (index === payoutIndex ? payout : item)),
            });
        }
    };

    const checkPayoutList = (payouts: ITaskPayout[]) => {
        let check = true;
        payouts.forEach(payout => {
            if (!payout.currency || !payout.amount) {
                check = false;
            } else if (!payout.provider?.provider_id) {
                check = false;
            }
        })
        return check;
    }

    const checkPayoutAmount = (payouts: ITaskPayout[]) => {
        let check = true;
        payouts.forEach(payout => {
            if (isNaN(+payout.amount)) {
                check = false;
            } else if (+payout.amount < 0) {
                check = false;
            }
        })
        return check;
    }

    const onSave = () => {
        onChange(localData);
        if (localData.type === 'Task') {
            if (!localData.payouts.length) {
                return toast('Attention', 5000, 'Number of contributors should be greater than equal to 1', '')();
            }
            if (!checkPayoutList(localData.payouts)) {
                return toast('Attention', 5000, 'Please fill all the payout details', '')();
            }
            if (!checkPayoutAmount(localData.payouts)) {
                return toast('Attention', 5000, 'Please enter valid payout amount', '')();
            }
            const payload: OpportunityRequest = {
                dao_id: daoid!,
                project_id: projectId!,
                task_id: taskData.task_id!,
                type: JobsEnums.JobType.TASK,
                title: taskData.title,
                description: '',
                description_raw: '',
                created_by: getMemberId(),
                visibility: JobsEnums.Visibility.PUBLIC,
                status: JobsEnums.JobStatus.OPEN,
                req_people_count: countContributors || 0,
                captain: false,
                skills: localData.skills,
                tags: taskData.tags!,
                experience: 0,
                open_to: Object.values(JobsEnums.OpportunityOpenTo),
                job_format: JobsEnums.JobFormat.FREELANCE,
                payout: localData.payouts.map((payout) => {
                    return {
                        link_type: 'task',
                        link_id: taskData.task_id!,
                        provider_id: payout.provider.provider_id,
                        payout_amount: +payout.amount,
                        payout_currency: payout.currency,
                        completed: false,
                        status: JobsEnums.JobPayoutStatus.UNASSIGNED,
                    };
                }),
            };

            try {
                createOpportunity({ opportunity: payload })
                    .unwrap()
                    .then((res) => {
                        setIdEdit(false);
                        toast('Success', 3000, 'Job created successfully', '')();
                        sendNotification({
                            to: [daoid!],
                            for: NotificationsEnums.NotificationFor.ADMIN_MEMBER,
                            from: member_id,
                            by: NotificationsEnums.NotificationCreatedby.MEMBER,
                            metadata: {
                                id: taskData.task_id!,
                                redirect_link: `/${daoid}/projects/${projectId}/board`
                            },
                            type: NotificationsEnums.SocketEventsToServiceProject.TASK_POSTED_AS_JOB_OR_BOUNTY,
                        });
                        sendNotification({
                            to: [],
                            for: NotificationsEnums.NotificationFor.MEMBER,
                            from: member_id,
                            by: NotificationsEnums.NotificationCreatedby.MEMBER,
                            metadata: {
                                id: res?.data?.job_id!,
                                redirect_link: `/jobs/tasks`
                            },
                            type: NotificationsEnums.SocketEventsToServicePayment.JOB_POSTED_NOTIFICATION,
                        });
                    })
            } catch (err: any) {
                toast('Failure', 3000, 'Failed to create job', '')();
            }
        } else if (localData.type === 'Bounties') {
            if (!localData.payouts.length) {
                return toast('Attention', 5000, 'Number of winners should be greater than equal to 1', '')();
            }
            if (!checkPayoutList(localData.payouts)) {
                return toast('Attention', 5000, 'Please fill payout for all the positions', '')();
            }
            if (!checkPayoutAmount(localData.payouts)) {
                return toast('Attention', 5000, 'Please enter valid payout amount', '')();
            }
            const payload: BountyRequest = {
                dao_id: daoid!,
                project_id: projectId!,
                task_id: taskData.task_id!,
                title: taskData.title,
                winner_count: countWinners || 0,
                created_by: getMemberId(),
                visibility: JobsEnums.Visibility.PUBLIC,
                status: JobsEnums.JobStatus.OPEN,
                tags: taskData.tags!,
                skills: localData.skills,
                payout: localData.payouts.map((payout) => {
                    return {
                        link_type: 'task',
                        link_id: taskData.task_id!,
                        provider_id: payout.provider.provider_id,
                        payout_amount: +payout.amount,
                        payout_currency: payout.currency,
                        completed: false,
                        status: JobsEnums.JobPayoutStatus.UNASSIGNED,
                    };
                }),
            };

            try {
                createBounty({ bounty: payload })
                    .unwrap()
                    .then((res) => {
                        setIdEdit(false);
                        toast('Success', 3000, 'Job created successfully', '')();
                        sendNotification({
                            to: [daoid!],
                            for: NotificationsEnums.NotificationFor.ADMIN_MEMBER,
                            from: member_id,
                            by: NotificationsEnums.NotificationCreatedby.MEMBER,
                            metadata: {
                                id: taskData.task_id!,
                                redirect_link: `/${daoid}/projects/${projectId}/board`
                            },
                            type: NotificationsEnums.SocketEventsToServiceProject.TASK_POSTED_AS_JOB_OR_BOUNTY,
                        });
                        sendNotification({
                            to: [],
                            for: NotificationsEnums.NotificationFor.MEMBER,
                            from: member_id,
                            by: NotificationsEnums.NotificationCreatedby.MEMBER,
                            metadata: {
                                id: res?.data?.bounty_id!,
                                redirect_link: `/jobs/bounty`
                            },
                            type: NotificationsEnums.SocketEventsToServicePayment.BOUNTY_POSTED_NOTIFICATION,
                        });
                    })
            } catch (err: any) {
                toast('Failure', 3000, 'Failed to create job', '')();
            }
        }
    };

    const payoutList = useMemo(() => {
        if (localData.type === 'Task') {
            return localData.payouts;
        }
        const payout = localData.payouts[payoutIndex];
        return payout ? [payout] : [];
    }, [payoutIndex, localData]);

    useEffect(() => {
        setIdEdit(edit);
    }, [edit])

    useEffect(() => {
        setLocalData(CloneObject(data));
    }, [data]);

    useEffect(() => {
        if (localData.type === 'Bounties' && countWinners) {
            if (countWinners < localData.payouts.length) {
                setLocalData({ ...localData, payouts: localData.payouts.slice(0, countWinners) });
                return;
            }
            const payouts = localData.payouts.slice(0, countWinners);
            for (let i = payouts.length - 1; i < countWinners - 1; i++) {
                payouts.push(createPayout());
            }
            setLocalData({ ...localData, payouts });
        }
    }, [localData.type, countWinners]);

    useEffect(() => {
        if (localData.type === 'Task' && countContributors !== undefined) {
            console.log('check1');
            if (countContributors === 0) {
                console.log('check2');
                setLocalData({ ...localData, payouts: [] });
                return;
            }
            if (countContributors < localData.payouts.length) {
                setLocalData({
                    ...localData,
                    payouts: localData.payouts.slice(0, countContributors),
                });
                return;
            }
            const payouts = localData.payouts.slice(0, countContributors);
            for (let i = payouts.length - 1; i < countContributors - 1; i++) {
                payouts.push(createPayout());
            }
            setLocalData({ ...localData, payouts });
        }
    }, [localData.type, countContributors]);

    console.log(localData.payouts, payoutList)

    return (
        <ProjectsAccordeon
            className={css.item}
            classNameActive={css.itemActive}
            // onClose={() => setLocalData({...data})}
            button={
                (active) => (
                    <div className={css.item_button}>
                        <Checkbox className={css.item_checkbox} active={false} />
                        <h4 className={css.item_title}>{taskData.title}</h4>
                        {/* <p className={css.item_postJobTitle}>Post as Job</p> */}
                        {!active && edit && (
                            <p className={css.details}>
                                <Sprite url="/img/sprite.svg#plus" />
                                <span>Add Details</span>
                            </p>
                        )}
                        {!edit && (
                            <p className={css.details_1}>
                                <span>Job Posted</span>
                            </p>
                        )}
                        <ArrowDownIcon className={css.item_downIcon} />
                    </div>
                )
            }
            content={
                <div
                    className={clsx(
                        css.item_content,
                        localData.type === 'Task' && css.item_contentTask
                    )}
                >
                    <div className={css.item_type}>
                        <div
                            className={css.item_type_btn}
                            onClick={() => isEdit && onChangeType('Task')}
                            data-analytics-click="job_type_radio_task"
                        >
                            <Radio
                                className={css.item_type_radio}
                                checked={localData.type === 'Task'}
                            />
                            <span>Task</span>
                        </div>
                        <div
                            className={css.item_type_btn}
                            onClick={() => isEdit && onChangeType('Bounties')}
                            data-analytics-click="job_type_radio_bounty"
                        >
                            <Radio
                                className={css.item_type_radio}
                                checked={localData.type === 'Bounties'}
                            />
                            <span>Bounties</span>
                        </div>
                    </div>
                    <MultiSelect
                        data={localData.skills.map((item) => ({ label: item, value: item }))}
                        onChange={(skills) =>
                            setLocalData({ ...localData, skills: skills.map((i) => i.label) })
                        }
                        className={css.item_skills}
                        classNameItem={css.item_skills_item}
                        classNameAdd={css.item_skills_add}
                        title="Skills"
                        addLabel="Add Skill"
                        dataClickId="job_card_skills"
                        disabled={!isEdit}
                    />
                    {localData.type === 'Bounties' && (
                        <div className={css.item_group}>
                            <h4 className={css.item_subtitle}>Number of Winners</h4>
                            <Input
                                className={css.item_numberWinners}
                                value={countWinners}
                                onChange={onChangeWinners}
                                disabled={!isEdit}
                                data-analytics-click="job_card_winners_input"
                            />
                        </div>
                    )}
                    {localData.type === 'Task' && (
                        <div className={css.item_group}>
                            <h4 className={css.item_subtitle}>Number of Contributors</h4>
                            <Input
                                className={css.item_numberWinners}
                                value={countContributors}
                                onChange={onChangeContributors}
                                disabled={!isEdit}
                                data-analytics-click="job_card_contributors_input"
                            />
                        </div>
                    )}
                    <div className={css.item_group}>
                        <h4 className={css.item_subtitle}>Payout</h4>
                        {localData.type === 'Bounties' && payoutList.length > 0 && (
                            <p className={css.item_enum}>
                                {indexes[payoutIndex]} Position {payoutIndex + 1}/
                                {localData.payouts.length}
                            </p>
                        )}
                        {/* <button className={css.connectWalletBtn}>
                            <Sprite url="/img/sprite.svg#wallet" />
                            <span>Set Up Wallet</span>
                        </button> */}
                        {payoutList.map((payout, key) => (
                            <div
                                className={css.item_row}
                                key={key}
                                data-analytics-click="job_card_payout_row"
                            >
                                <Payout
                                    data={payout}
                                    onChange={(payout) => onChangePayout(payout, key)}
                                    disabled={!isEdit}
                                />

                                {localData.type === 'Bounties' && (
                                    <div className={css.item_controls}>
                                        <button
                                            className={css.item_prevBtn}
                                            disabled={payoutIndex === 0}
                                            onClick={onPrevIndex}
                                            data-analytics-click="job_card_bounty_amount_prev"
                                        >
                                            <ArrowDownIcon />
                                        </button>
                                        <button
                                            className={css.item_nextBtn}
                                            disabled={payoutIndex === localData.payouts.length - 1}
                                            onClick={onNextIndex}
                                            data-analytics-click="job_card_bounty_amount_next"
                                        >
                                            <ArrowDownIcon />
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                        {/* {localData.type === 'Task' && isEdit && (
                            <button className={css.item_addPayout} onClick={addPayout}>
                                <PlusIcon />
                                <span>Add a New Transaction</span>
                            </button>
                        )} */}
                        {daoAccess && edit && (
                            <div style={{ marginTop: '24px'}}>
                                <SetupWallet />
                            </div>
                        )}
                        {localData.payouts.length > 0 && isEdit && (
                            <div className={css.item_footer}>
                                <Button
                                    className={css.item_submitBtn}
                                    onClick={onSave}
                                    color="green"
                                    data-analytics-click='job_card_save_payout_button'
                                >
                                    <span>Save {localData.type === 'Task' ? "Task" : "Bounty"}</span>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            }
        />
    );
};
