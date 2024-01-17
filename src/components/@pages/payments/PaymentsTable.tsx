import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import axios from 'axios';
import clsx from 'clsx';
import { awaitingPaymentObject } from 'store/services/payments/model';
import PaymentsTableItem from './PaymentsTableItem';
import './styles/PaymentsTable.scss';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import { TxHistoryObject, TxObject } from '@samudai_xyz/web3-sdk/dist/types/gnosis/utils/types';

interface PaymentsTableProps {
    className?: string;
    queuedData: TxObject[];
    historyData: TxHistoryObject[];
    upcoming: boolean;
    awaiting: boolean;
    awaitingData?: awaitingPaymentObject[];
    setTemp: Dispatch<SetStateAction<boolean>>;
    temp: boolean;
    updateStatus: (txHash: string, status: string) => void;
    selectedTxn?: awaitingPaymentObject[];
    setSelectedTxn?: (value: awaitingPaymentObject[]) => void;
}

const PaymentsTable: React.FC<PaymentsTableProps> = ({
    queuedData,
    historyData,
    className,
    upcoming,
    awaiting,
    awaitingData,
    setTemp,
    temp,
    updateStatus,
    selectedTxn,
    setSelectedTxn,
}) => {
    const { daoid } = useParams();
    const [payIds, setPayIds] = useState<any>({});

    const handleSelectAll = () => {
        if (awaitingData?.length === selectedTxn?.length) {
            setSelectedTxn?.([]);
        } else if (awaitingData?.length) {
            setSelectedTxn?.(awaitingData);
        }
    };

    const handleSingleSelect = (item: awaitingPaymentObject) => {
        if (selectedTxn?.some((txn) => txn.payout_id === item.payout_id)) {
            setSelectedTxn?.(selectedTxn.filter((txn) => txn.payout_id !== item.payout_id));
        } else {
            setSelectedTxn?.([...(selectedTxn || []), item]);
        }
    };

    useEffect(() => {
        const fn = async () => {
            const headers = {
                authorization: 'Bearer ' + localStorage.getItem('jwt'),
                daoId: daoid!,
            };

            const payments = await axios.get(
                `${process.env.REACT_APP_GATEWAY}api/payment/get/dao/${daoid}`,
                {
                    headers,
                }
            );

            console.log('payment_data', payments);

            const a: any = {};
            payments.data.data.data.forEach((payment: any) => {
                a[payment.safe_transaction_hash] = payment;
            });
            setPayIds(a);
        };
        fn();
    }, [daoid]);

    return (
        <div className={clsx('payments-table', className)}>
            <div className="payments-table__row payments-table__row_title">
                <div className="payments-table__row-content">
                    <div className="payments-table__col payments-table__col_check">
                        {awaiting ? (
                            <Checkbox
                                active={awaitingData?.length === selectedTxn?.length}
                                onClick={handleSelectAll}
                            />
                        ) : (
                            <></>
                        )}
                    </div>
                    <div className="payments-table__col payments-table__col_type">Type</div>
                    <div className="payments-table__col payments-table__col_date">Date</div>
                    <div className="payments-table__col payments-table__col_amount">Amount ($)</div>
                    <div className="payments-table__col payments-table__col_currency">Currency</div>
                    <div className="payments-table__col payments-table__col_request">
                        {!upcoming && !awaiting ? 'Executed By' : 'Initiated By'}
                    </div>
                    <div className="payments-table__col payments-table__col_approved">
                        {!!upcoming && 'Approved'}
                    </div>
                    <div className="payments-table__col payments-table__col_status">
                        {awaiting ? 'Linked To' : 'Status'}
                    </div>
                </div>
            </div>
            <TransitionGroup className="payments-table__items" component="ul">
                <>
                    {awaiting &&
                        awaitingData?.map((item, index) => (
                            <CSSTransition
                                key={item.payout_id}
                                timeout={500}
                                classNames="table-item"
                            >
                                <PaymentsTableItem
                                    id={index}
                                    data={item}
                                    upcoming={upcoming}
                                    awaitingData={item}
                                    awaiting={awaiting}
                                    setTemp={setTemp}
                                    updateStat={updateStatus}
                                    temp={temp}
                                    payIds={payIds}
                                    check={selectedTxn?.some(
                                        (txn) => txn.payout_id === item.payout_id
                                    )}
                                    setCheck={() => handleSingleSelect(item)}
                                />
                            </CSSTransition>
                        ))}
                    {upcoming &&
                        queuedData
                            .sort((a, b) => a.nonce - b.nonce)
                            .filter((item) => item.type !== 'OTHER')
                            .map((item, index) => (
                                <CSSTransition
                                    key={item.safeTxHash}
                                    timeout={500}
                                    classNames="table-item"
                                >
                                    <PaymentsTableItem
                                        id={index}
                                        queuedData={item}
                                        upcoming={upcoming}
                                        setTemp={setTemp}
                                        updateStat={updateStatus}
                                        temp={temp}
                                        payIds={payIds}
                                        queuedTxnDetails={queuedData
                                            .sort((a, b) => a.nonce - b.nonce)
                                            .filter((item) => item.type !== 'OTHER')}
                                    />
                                </CSSTransition>
                            ))}
                    {!awaiting &&
                        !upcoming &&
                        historyData
                            .filter((item) => item.type !== 'OTHER')
                            .map((item, index) => (
                                <CSSTransition
                                    key={item.safeTxHash}
                                    timeout={500}
                                    classNames="table-item"
                                >
                                    <PaymentsTableItem
                                        id={index}
                                        historyData={item}
                                        upcoming={upcoming}
                                        setTemp={setTemp}
                                        updateStat={updateStatus}
                                        temp={temp}
                                        payIds={payIds}
                                    />
                                </CSSTransition>
                            ))}
                </>
            </TransitionGroup>
        </div>
    );
};

export default PaymentsTable;
