import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import axios from 'axios';
import clsx from 'clsx';
import { awaitingPaymentObject, daoPaymentObject } from 'store/services/payments/model';
import { IPayment } from 'utils/types/Payments';
import PaymentsTableItem from './PaymentsTableItem';
import './styles/PaymentsTable.scss';

interface PaymentsTableProps {
    className?: string;
    data?: daoPaymentObject[];
    upcoming: boolean;
    awaiting: boolean;
    awaitingData?: awaitingPaymentObject[];
    setTemp: Dispatch<SetStateAction<boolean>>;
    temp: boolean;
    updateStatus: any;
}

const PaymentsTable: React.FC<PaymentsTableProps> = ({
    data,
    className,
    upcoming,
    awaiting,
    awaitingData,
    setTemp,
    temp,
    updateStatus,
}) => {
    const { daoid } = useParams();
    const [payIds, setPayIds] = useState<any>({});
    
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
                a[payment.transaction_hash] = payment.payment_id;
            });
            setPayIds(a);
        };
        awaiting && fn();
    }, [daoid]);

    return (
        <div className={clsx('payments-table', className)}>
            <div className="payments-table__row payments-table__row_title">
                <div className="payments-table__row-content">
                    <div className="payments-table__col payments-table__col_type">Type</div>
                    <div className="payments-table__col payments-table__col_date">Date</div>
                    <div className="payments-table__col payments-table__col_amount">Amount</div>
                    <div className="payments-table__col payments-table__col_currency">Currency</div>
                    <div className="payments-table__col payments-table__col_request">Receiver</div>
                    <div className="payments-table__col payments-table__col_approved">{awaiting ? "Type" : "Approved"}</div>
                    <div className="payments-table__col payments-table__col_status">Status</div>
                    <div className="payments-table__col payments-table__col_link">Link</div>
                </div>
            </div>
            <TransitionGroup className="payments-table__items" component="ul">
                {awaiting
                    ? awaitingData
                          ?.map((item) => (
                              <CSSTransition
                                  key={item.payout_id}
                                  timeout={500}
                                  classNames="table-item"
                              >
                                  <PaymentsTableItem
                                      data={item}
                                      upcoming={upcoming}
                                      awaitingData={item}
                                      awaiting={awaiting}
                                      setTemp={setTemp}
                                      updateStat={updateStatus}
                                      temp={temp}
                                      payIds={payIds}
                                  />
                              </CSSTransition>
                          ))
                    : data
                          ?.sort((a, b) => +b.id - +a.id)
                          .map((item) => (
                              <CSSTransition key={item.id} timeout={500} classNames="table-item">
                                  <PaymentsTableItem
                                      data={item}
                                      upcoming={upcoming}
                                      setTemp={setTemp}
                                      updateStat={updateStatus}
                                      temp={temp}
                                      payIds={payIds}
                                  />
                              </CSSTransition>
                          ))}
            </TransitionGroup>
        </div>
    );
};

export default PaymentsTable;
