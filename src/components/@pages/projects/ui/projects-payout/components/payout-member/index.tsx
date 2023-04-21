import React from 'react';
import { IPayout, ITransaction } from '../..';
import { PayoutAccordeon } from '../payout-accordeon';
import { PayoutData } from '../payout-data';
import { ArrowDownIcon } from 'components/editor/ui/icons';
import { v4 as uuidv4 } from 'uuid'
import PlusIcon from 'ui/SVG/PlusIcon';
import css from './payout-member.module.scss';

interface PayoutMemberProps {
    payout: IPayout;
    onChangePayout: (payout: IPayout) => void;
}

export const PayoutMember: React.FC<PayoutMemberProps> = ({ payout, onChangePayout }) => {
    const addTransaction = () => {
        onChangePayout({
            ...payout,
            payout: [
                ...payout.payout,
                {
                    id: uuidv4(),
                    ammount: 1,
                    currency: 'USDT',
                    provider: 'Gnosis Safe',
                },
            ],
        });
    };

    const changeTransaction = (item: ITransaction) => {
        onChangePayout({ 
            ...payout, 
            payout: payout.payout.map((oldItem) => oldItem.id === item.id ? item : oldItem) 
        })
    } 

    const removeTransaction = (item: ITransaction) => {
        onChangePayout({ 
            ...payout, 
            payout: payout.payout.filter(i => i.id !== item.id) 
        });
    }

    return (
        <PayoutAccordeon
            className={css.item}
            classNameActive={css.itemActive}
            button={
                <div className={css.item_button}>
                    <div className={css.item_user_img}>
                        <img
                            src={payout.receiver.profile_picture || '/img/icons/user-4.png'}
                            className="img-cover"
                            alt="avatar"
                        />
                    </div>
                    <h4 className={css.item_user_name}>{payout.receiver.name || 'Unknown'}</h4>
                    {payout.payout.length > 0 && <p className={css.item_progress}>Payout Set</p>}
                    <ArrowDownIcon className={css.item_downIcon} />
                </div>
            }
            content={
                <div className={css.item_content}>
                    <div className={css.item_list}>
                        {payout.payout.map((item, idx) => (
                            <PayoutData 
                                data={item} 
                                onRemove={removeTransaction.bind(null, item)}
                                onChange={newItem => changeTransaction(newItem)}
                                key={item.id} 
                            />
                        ))}
                    </div>
                    <button className={css.item_addTransaction} onClick={addTransaction}>
                        <PlusIcon />
                        <span>Add a New Transaction</span>
                    </button>
                </div>
            }
        />
    );
};
