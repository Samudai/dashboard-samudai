import React, { useState } from 'react';
import { CSSTransition } from 'react-transition-group';
import { JobsPayout } from '../jobs-payout';
import { JobsSkills } from '../jobs-skills';
import clsx from 'clsx';
import { Descendant } from 'slate';
import { useObjectState } from 'hooks/use-object-state';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import Popup from 'components/@popups/components/Popup/Popup';
import { Editor, deserialize } from 'components/editor';
import { PayoutBounty, PayoutMultiple, PayoutSingle } from 'components/payout';
import { IBountyPayout, IPayout } from 'components/payout/types';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import { IMember } from 'utils/types/User';
import css from './jobs-add-modal.module.scss';
import { createPayoutDef, totalPayout } from 'components/payout/lib';
import { PayoutAdd } from 'components/payout/ui/payout-add';
import { toast } from 'utils/toast';
import DatePicker from 'ui/@form/date-picker/date-picker';
import dayjs, { Dayjs } from 'dayjs';

interface JobsAddModalProps {
    type: 'task' | 'bounty';
    onClose: () => void;
}

interface ITempProject {
    id: string;
    title: string;
}

interface Inputs {
    title: string;
    reviewer: IMember | null;
    description: Descendant[];
    skills: string[];
    multipleApplicants: boolean;
    countApplicants: number;
    countWinners: number;
    associated_project: ITempProject | null;
    payout: IPayout[];
    bountyPayout: IBountyPayout[];
    deadline: Dayjs;
}

const optionApplicants = [
    { value: true, label: 'Yes' },
    { value: false, label: 'No' },
];

const projects = [
    { id: '1', title: 'Landing Page Designs' },
    { id: '2', title: 'Dashboard project' },
    { id: '3', title: 'Animation presentation' },
];

export const JobsAddModal: React.FC<JobsAddModalProps> = ({ type, onClose }) => {
    const [isPayout, setIsPayout] = useState(false);
    const [confirmedPayout, setConfirmedPayout] = useState(false);

    const [state, setState] = useObjectState<Inputs>({
        title: '',
        reviewer: null,
        description: deserialize(''),
        skills: [],
        multipleApplicants: false,
        countApplicants: 0,
        countWinners: 0,
        associated_project: null,
        payout: [],
        bountyPayout: [],
        deadline: dayjs().add(1, 'day')
    });

    const changePayout = (payout: IPayout) => {
        setState({ payout: state.payout.map(p => p.id === payout.id ? payout : p) });
    }

    const removePayout = (payout: IPayout) => {
        setState({ payout: state.payout.filter(p => p.id !== payout.id) });
    }

    const addPayout = () => {
        setState({ payout: [...state.payout, createPayoutDef()] })
    }

    const confirmPayout = () => {
        setConfirmedPayout(true);
        setIsPayout(false);
    }

    const onSubmit = () => {
        onClose();
        toast('Success', 5000, '', 'Your Job has Been Succesfully Created')();
    }

    return (
        <Popup className={css.creator}>
            <div className={css.head}>
                <Input
                    className={css.head_input}
                    value={state.title}
                    onChange={(ev) => setState({ title: ev.target.value })}
                    placeholder="Add Job Title"
                />
                <CloseButton onClick={onClose} />
            </div>

            <ProjectsMember
                className={css.reviewer}
                values={state.reviewer ? [state.reviewer] : []}
                onChange={([reviewer]) => setState({ reviewer: reviewer || null })}
                title="Reviewer"
                single
                closeOnClick
            />

            <div className={css.creator_item}>
                <h3 className={css.creator_title}>Description</h3>
                <Editor
                    readOnly={false}
                    placeholder="Enter your text"
                    className={css.editor}
                    value={state.description}
                    onChange={(value) => setState({ description: value })}
                />
            </div>

            <div className={css.creator_item}>
                <JobsSkills
                    values={state.skills}
                    onChange={(skills) => setState({ skills })}
                    hints={['User Research', 'UI/UX Design', 'Mockup']}
                />
            </div>

            {type === 'task' && (
                <div className={css.creator_item}>
                    <div className={css.creator_row}>
                        <div className={css.creator_col}>
                            <h3 className={css.creator_title}>Multiple Applicants</h3>
                            <Select
                                className={`${css.select} ${css.selectApplicants}`}
                                closeClickItem
                                closeClickOuside
                            >
                                <Select.Button className={css.select_button} arrow>
                                    {state.multipleApplicants ? 'Yes' : 'No'}
                                </Select.Button>
                                <Select.List className={css.select_list}>
                                    {optionApplicants.map((item) => (
                                        <Select.Item
                                            className={clsx(
                                                css.select_option,
                                                item.value === state.multipleApplicants &&
                                                    css.select_optionActive
                                            )}
                                            onClick={() =>
                                                setState({ multipleApplicants: item.value })
                                            }
                                            key={item.label}
                                        >
                                            {item.label}
                                        </Select.Item>
                                    ))}
                                </Select.List>
                            </Select>
                        </div>
                        {state.multipleApplicants && (
                            <div className={css.creator_col} data-margin>
                                <h3 className={css.creator_title}>Number of Applicants</h3>
                                <Input
                                    value={state.countApplicants}
                                    onChange={(ev) =>
                                        setState({ countApplicants: +ev.target.value || 0 })
                                    }
                                    className={css.count_applicants}
                                    placeholder="Value..."
                                />
                            </div>
                        )}
                    </div>
                </div>
            )}

            {type === 'bounty' && (
                <div className={css.creator_item}>
                    <div className={css.creator_row} data-spacer>
                        <div className={css.creator_col}>
                                <h3 className={css.creator_title}>Number of Winners</h3>
                                <Input
                                    className={css.count_winners}
                                    value={state.countWinners}
                                    onChange={(ev) =>
                                        setState({ countWinners: +ev.target.value || 0 })
                                    }
                                    placeholder="Value..."
                                />

                        </div>
                        <div className={css.creator_col}>
                            <h3 className={css.creator_title}>Deadline</h3>
                            <DatePicker 
                                position="right"
                                className={css.deadline}
                                value={state.deadline}
                                onChange={deadline => deadline && setState({ deadline })}
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className={css.creator_item}>
                <h3 className={css.creator_title}>Associated Project</h3>

                <Select className={css.select} closeClickItem closeClickOuside>
                    <Select.Button className={css.select_button} arrow>
                        {state.associated_project ? (
                            state.associated_project.title
                        ) : (
                            <strong>Choose project...</strong>
                        )}
                    </Select.Button>
                    <Select.List className={css.select_list}>
                        {projects.map((item) => (
                            <Select.Item
                                className={clsx(
                                    css.select_option,
                                    item.id === state.associated_project?.id &&
                                        css.select_optionActive
                                )}
                                onClick={() => setState({ associated_project: item })}
                                key={item.id}
                            >
                                {item.title}
                            </Select.Item>
                        ))}
                    </Select.List>
                </Select>
            </div>

            <div className={css.controls}>
                {!confirmedPayout && (
                    <Button
                        className={css.controls_setupBtn}
                        onClick={setIsPayout.bind(null, true)}
                        color="green"
                    >
                        <span>Set Up Payout</span>
                    </Button>
                )}
                {confirmedPayout && (
                    <Button
                        className={css.controls_setupBtn}
                        onClick={onSubmit}
                        color="green"
                    >
                        <span>Apply Edits</span>
                    </Button>
                )}
            </div>

            <CSSTransition 
                classNames={css} 
                in={isPayout} 
                timeout={350} 
                mountOnEnter 
                unmountOnExit
            >
                <div className={css.payout}>
                    {type === 'task' && state.multipleApplicants && (
                        <JobsPayout 
                            onClose={setIsPayout.bind(null, false)}
                            onConfirm={confirmPayout}
                            totalPayout={totalPayout(state.payout)}
                            renderPayout={ 
                                <>
                                    {state.payout.map(p => (
                                        <div 
                                            className={css.payout_multipleItem} 
                                            key={p.id}
                                        >
                                            <PayoutMultiple
                                                countApplicants={state.countApplicants}
                                                payout={p}
                                                onChange={changePayout}
                                                onRemove={removePayout}        
                                            />
                                        </div>
                                    ))}
                                    <div className={css.payout_addItem}>
                                        <PayoutAdd onAdd={addPayout} />
                                    </div>
                                </>
                            }
                        />
                    )}

                    {type === 'task' && !state.multipleApplicants && (
                        <JobsPayout 
                            onClose={setIsPayout.bind(null, false)}
                            onConfirm={confirmPayout}
                            totalPayout={totalPayout(state.payout)}
                            renderPayout={ 
                                <PayoutSingle
                                    payout={state.payout}
                                    onChange={(payout) => setState({ payout })}
                                />
                            }
                        />
                    )}

                    {type === 'bounty' && (
                        <JobsPayout 
                            onClose={setIsPayout.bind(null, false)}
                            onConfirm={confirmPayout}
                            totalPayout={
                                totalPayout(
                                    state.bountyPayout.map(item => item.transactions).flat()
                                )
                            }
                            renderPayout={
                                <PayoutBounty 
                                    payout={state.bountyPayout}
                                    onChange={(bountyPayout) => setState({ bountyPayout })}
                                />
                            }
                        />
                    )}
                </div>
            </CSSTransition>
        </Popup>
    );
};
