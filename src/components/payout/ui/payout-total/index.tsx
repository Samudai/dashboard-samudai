import React, { useMemo } from 'react';
import css from './payout-total.module.scss';

interface PayoutTotalProps {
    title?: string;
    data: Record<string, number>;
}

export const PayoutTotal: React.FC<PayoutTotalProps> = ({ title, data }) => {
    const payout = useMemo(() => {
        const payout = Object.entries(data).map(([currency, value]) => ({ currency, value }));

        if (payout.length <= 1)
            return [{ currency: 'Total', value: `${payout[0]?.currency || ''} ${payout[0]?.value || 0}` }];

        return payout;
    }, [data]);

    return (
        <div className={css.total}>
            <h3 className={css.total_title}>{title || "Confirm Payout"}</h3>
            <ul className={css.total_list}>
                {payout.map((item) => (
                    <li className={css.total_item} key={item.currency}>
                        <span>{item.currency} Payout</span>
                        <span>{item.value}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};
