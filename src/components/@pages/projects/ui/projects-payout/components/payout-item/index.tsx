import React, { useMemo } from 'react';
import { IPayout } from '../..';
import { ProjectsAccordeon } from '../../../projects-accordeon';
import { PayoutAddContributor } from '../payout-add-contributor';
import { PayoutMember } from '../payout-member';
import { v4 as uuidv4 } from 'uuid';
import { ArrowDownIcon } from 'components/editor/ui/icons';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import PlusIcon from 'ui/SVG/PlusIcon';
import { IMember } from 'utils/types/User';
import css from './payout-item.module.scss';

interface PayoutItemProps {
    title: string;
    contributors: IMember[];
    payoutList: IPayout[];
    onChangePayout: (payoutList: IPayout[]) => void;
}

export const PayoutItem: React.FC<PayoutItemProps> = ({
    title,
    contributors,
    payoutList,
    onChangePayout,
}) => {
    const handleAddPayout = (receiver: IMember) => {
        onChangePayout([
            ...payoutList,
            {
                id: uuidv4(),
                receiver,
                payout: [],
            },
        ]);
    };

    const handleChangePayout = (payout: IPayout) => {
        onChangePayout(
            payoutList.map((oldPayout) => (oldPayout.id === payout.id ? payout : oldPayout))
        );
    };

    const stats = useMemo(() => {
        let count = 0;
        let done = 0;
        for (let { payout } of payoutList) {
            count++;
            if (payout.length) done++;
        }
        if (count === 0 && done === 0) return null;
        return { count, done };
    }, [payoutList]);

    return (
        <ProjectsAccordeon
            className={css.item}
            classNameActive={css.itemActive}
            button={
                <div className={css.item_button}>
                    <Checkbox
                        className={css.item_checkbox}
                        active={(stats && stats.count === stats.done) || false}
                    />
                    <h4 className={css.item_title}>{title}</h4>
                    {stats === null && (
                        <button className={css.item_addPayoutBtn}>
                            <PlusIcon />
                            <span>Add Payout</span>
                        </button>
                    )}
                    {stats !== null && (
                        <p className={css.item_button_progress}>
                            {stats.done} of {stats.count} Payout Set
                        </p>
                    )}
                    <ArrowDownIcon className={css.item_downIcon} />
                </div>
            }
            content={
                <div className={css.item_content}>
                    <h4 className={css.item_contributor_title}>Name of the Contributor</h4>

                    <PayoutAddContributor contributors={contributors} onChange={handleAddPayout} />

                    <div className={css.item_payouts}>
                        {payoutList.map((payout, id) => (
                            <PayoutMember
                                payout={payout}
                                onChangePayout={handleChangePayout}
                                key={id}
                            />
                        ))}
                    </div>
                </div>
            }
        />
    );
};
