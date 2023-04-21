import React, { useEffect, useMemo, useState } from 'react';
import ReactSelect, { StylesConfig } from 'react-select';
import { ITaskJob, ITaskPayout } from '../..';
import { ProjectsAccordeon } from '../../../projects-accordeon';
import clsx from 'clsx';
import { v4 as uuidv4 } from 'uuid';
import { selectStyles } from 'root/constants/selectStyles';
import { ArrowDownIcon } from 'components/editor/ui/icons';
import MultiSelect from 'components/multi-select';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import PlusIcon from 'ui/SVG/PlusIcon';
import { CloneObject } from 'utils/clone-object';
import css from './job-card.module.scss';

interface JobCardProps {
    data: ITaskJob;
    title: string;
    onChange: (job: ITaskJob) => void;
}

const indexes = [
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

const styles: StylesConfig<any> = {
    ...selectStyles,
    control: (base, props) => ({
        ...selectStyles.control?.(base, props),
        padding: '2px 14px',
        minHeight: 40,
        background: '#2B2E31',
        borderRadius: 12,
    }),
    menu: (base, props) => ({
        ...selectStyles.menu?.(base, props),
        background: '#2B2E31',
    }),
    option: (base, props) => ({
        ...selectStyles.option?.(base, props),
        padding: '2px 14px',
    }),
};

const createPayout = (): ITaskPayout => ({
    id: uuidv4(),
    ammount: '1',
    currency: 'USDT',
    provider: 'Gnosis Safe',
});

export const JobCard: React.FC<JobCardProps> = ({ title, data, onChange }) => {
    const [localData, setLocalData] = useState<ITaskJob>(CloneObject(data));
    const [payoutIndex, setPayoutIndex] = useState(0);

    const onChangeWinners = (ev: React.ChangeEvent<HTMLInputElement>) => {
        let value = +ev.target.value.replaceAll(/\D+/g, '');
        if (value > 10) {
            setLocalData({ ...localData, count_winners: 10 });
        } else {
            setLocalData({ ...localData, count_winners: value });
        }
    };

    const correctPayoutLength = () => {
        const payouts = localData.payouts.slice(0, localData.count_winners);
        for (let i = payouts.length - 1; i < localData.count_winners - 1; i++) {
            payouts.push(createPayout());
        }
        setLocalData({ ...localData, payouts });
    };

    const onChangeType = (type: 'Task' | 'Bounties') => {
        setLocalData({
            ...data,
            count_winners: data.payouts.length,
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

    const onChangePayout = (payout: ITaskPayout) => {
        setLocalData({
            ...localData,
            payouts: localData.payouts.map((item) => (item.id === payout.id ? payout : item)),
        });
    };

    const addPayout = () => {
        setLocalData({ ...localData, payouts: [...localData.payouts, createPayout()] });
    };

    const saveData = () => {
        onChange(localData);
    };

    useEffect(() => {
        if (localData.type === 'Bounties') {
            correctPayoutLength();
        }
    }, [localData.count_winners]);

    const payoutList = useMemo(() => {
        if (localData.type === 'Task') {
            return localData.payouts;
        }
        const payout = localData.payouts[payoutIndex];
        return payout ? [payout] : [];
    }, [payoutIndex, localData]);

    return (
        <ProjectsAccordeon
            className={css.item}
            classNameActive={css.itemActive}
            onClose={() => setLocalData({...data})}
            button={
                <div className={css.item_button}>
                    <Checkbox className={css.item_checkbox} active={false} />
                    <h4 className={css.item_title}>{title}</h4>
                    <p className={css.item_postJobTitle}>Post as Job</p>
                    <ArrowDownIcon className={css.item_downIcon} />
                </div>
            }
            content={
                <div
                    className={clsx(
                        css.item_content,
                        localData.type === 'Task' && css.item_contentTask
                    )}
                >
                    <div className={css.item_type}>
                        <div className={css.item_type_btn} onClick={() => onChangeType('Task')}>
                            <Radio
                                className={css.item_type_radio}
                                checked={localData.type === 'Task'}
                            />
                            <span>Task</span>
                        </div>
                        <div className={css.item_type_btn} onClick={() => onChangeType('Bounties')}>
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
                    />
                    {localData.type === 'Bounties' && (
                        <div className={css.item_group}>
                            <h4 className={css.item_subtitle}>Number of Winners</h4>
                            <Input
                                className={css.item_numberWinners}
                                value={localData.count_winners}
                                onChange={onChangeWinners}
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
                        {payoutList.map((payout) => (
                            <div className={css.item_row}>
                                <ReactSelect
                                    className={css.item_provider}
                                    options={[
                                        { label: 'Gnosis Safe', value: 'gnosis-safe' },
                                        { label: 'Blockdaemon', value: 'Blockdaemon' },
                                        { label: 'Chainstack', value: 'Chainstack' },
                                    ]}
                                    value={{
                                        value: payout.provider,
                                        label: payout.provider,
                                    }}
                                    classNamePrefix="rs"
                                    onChange={(data: any) => {
                                        onChangePayout({ ...payout, provider: data.label });
                                    }}
                                    styles={styles}
                                    formatOptionLabel={(data: { label: string; value: string }) => (
                                        <p className={css.item_label}>{data.label}</p>
                                    )}
                                />

                                <ReactSelect
                                    className={css.item_currency}
                                    options={[
                                        { label: 'USDT', value: 'usdt' },
                                        { label: 'CFX', value: 'cfx' },
                                        { label: 'BUSD', value: 'busd' },
                                    ]}
                                    value={{
                                        value: payout.currency,
                                        label: payout.currency,
                                    }}
                                    classNamePrefix="rs"
                                    onChange={(data: any) =>
                                        onChangePayout({ ...payout, currency: data.label })
                                    }
                                    styles={styles}
                                    formatOptionLabel={(data: { label: string; value: string }) => (
                                        <p className={css.item_label}>{data.label}</p>
                                    )}
                                />

                                <Input
                                    className={css.item_input}
                                    value={payout.ammount}
                                    onChange={(ev) =>
                                        onChangePayout({
                                            ...payout,
                                            ammount: ev.target.value,
                                        })
                                    }
                                />

                                {localData.type === 'Bounties' && (
                                    <div className={css.item_controls}>
                                        <button
                                            className={css.item_prevBtn}
                                            disabled={payoutIndex === 0}
                                            onClick={onPrevIndex}
                                        >
                                            <ArrowDownIcon />
                                        </button>
                                        <button
                                            className={css.item_nextBtn}
                                            disabled={payoutIndex === localData.payouts.length - 1}
                                            onClick={onNextIndex}
                                        >
                                            <ArrowDownIcon />
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                        {localData.type === 'Task' && (
                            <button className={css.item_addPayout} onClick={addPayout}>
                                <PlusIcon />
                                <span>Add a New Transaction</span>
                            </button>
                        )}
                        {localData.payouts.length > 0 && (
                            <div className={css.item_footer}>
                                <Button 
                                    className={css.item_submitBtn} 
                                    onClick={saveData}
                                    color="green" 
                                >
                                    <span>
                                        {localData.type === 'Task' ? 'Save Task' : 'Save Bounty'}
                                    </span>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            }
        />
    );
};
