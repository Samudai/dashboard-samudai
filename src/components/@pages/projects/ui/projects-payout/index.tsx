import React, { useMemo } from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import CloseButton from 'ui/@buttons/Close/Close';
import { PayoutItem } from './components';
import css from './projects-payout.module.scss';
import { usePayouts } from 'components/tasks-board/lib/hooks/use-payouts';
import { useTypedSelector } from 'hooks/useStore';
import { payoutsList } from 'store/features/projects/projectSlice';

interface ProjectsPayoutProps {
    link: {
        type: 'task' | 'subtask',
        id: string
    }
    onClose?: () => void;
}

export interface ITransaction {
    id: string;
    provider: string;
    currency: string;
    ammount: string | number;
}

export const ProjectsPayout: React.FC<ProjectsPayoutProps> = ({ link, onClose }) => {
    const payoutList = useTypedSelector(payoutsList);

    const totalPayout = useMemo(() => {
        const total: Record<string, number> = {};

        for(let {payout_currency, payout_amount} of payoutList) {
            if(!+payout_amount) continue;
            total[payout_currency] = total[payout_currency] ? total[payout_currency] + +payout_amount : +payout_amount;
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
                            link={link}
                        />
                    </li>
                </ul>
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
            {/* <div className={css.payout_controls}>
                <Button className={css.payout_confirmBtn} color="green">
                    <span>Confirm Payout</span>
                </Button>
            </div> */}
        </Popup>
    );
};
