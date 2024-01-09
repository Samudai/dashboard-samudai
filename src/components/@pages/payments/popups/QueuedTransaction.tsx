import Popup from 'components/@popups/components/Popup/Popup';
import styles from '../styles/QueuedTransaction.module.scss';
import Sprite from 'components/sprite';
import Progress from 'ui/Progress/Progress';
import clsx from 'clsx';
import Button from 'ui/@buttons/Button/Button';
import dayjs from 'dayjs';

interface QueuedTransactionProps {
    type?: 'Batch' | 'Normal';
    onClose: () => void;
    data: any;
}

const dummyTransactions = [
    {
        address: '0xF37a50ab0a4d35DEabF23cb53f5Af2c46f35988b',
        currency: 'ETH',
        amount: 24,
    },
    {
        address: '0xF37a50ab0a4d35DEabF23cb53f5Af2c46f35988b',
        currency: 'ETH',
        amount: 24,
    },
    {
        address: '0xF37a50ab0a4d35DEabF23cb53f5Af2c46f35988b',
        currency: 'ETH',
        amount: 24,
    },
    {
        address: '0xF37a50ab0a4d35DEabF23cb53f5Af2c46f35988b',
        currency: 'ETH',
        amount: 24,
    },
];

const QueuedTransaction: React.FC<QueuedTransactionProps> = ({ type, onClose, data }) => {
    if (!type) return <></>;

    console.log(data);

    return (
        <Popup
            header={`${type} Transaction`}
            headerClass={styles.header_title}
            className={styles.root}
            onClose={onClose}
        >
            <div className={styles.header_action}>
                <div className={styles.header_action__status}>Pending</div>
                <div className={styles.header_action__discussion}>
                    Create Discussion <Sprite url="/img/sprite.svg#arrow-right" />
                </div>
            </div>
            <div className={styles.body_details}>
                <div className={styles.body_details_item}>
                    <span className={styles.body_details_item__title}>Start Date</span>
                    <span className={styles.body_details_item__info}>
                        {dayjs(data?.submissionDate)?.format('ddd, MMM D, YYYY')}
                    </span>
                </div>
                <div className={styles.body_details_item}>
                    <span className={styles.body_details_item__title}>Type</span>
                    <span className={styles.body_details_item__info}>{data.paymentType}</span>
                </div>
                <div className={styles.body_details_item}>
                    <span className={styles.body_details_item__title}>Initiated by</span>
                    <span className={styles.body_details_item__info}></span>
                </div>
            </div>
            <ul className={clsx(styles.body_list, 'orange-scrollbar')}>
                <li className={styles.body_list_item}>
                    <span className={styles.body_list__title}>Wallet Address</span>
                    <span className={styles.body_list__title}>Currency</span>
                    <span className={styles.body_list__title}>Amount</span>
                </li>
                {data.extras.dataDecoded?.parameters[0]?.valueDecoded?.map(
                    (txn: any, i: number) => (
                        <li className={styles.body_list_item} key={i}>
                            <span className={styles.body_list__info} style={{ color: '#FDC087' }}>
                                {txn.to}
                            </span>
                            <span className={styles.body_list__info}></span>
                            <span className={styles.body_list__info}></span>
                        </li>
                    )
                )}
            </ul>
            <div className={styles.progress}>
                <div className={styles.progress_title}>Voting Signatures</div>
                <div className={styles.progress_body}>
                    <div className={clsx(styles.progress_bar, styles.progress_bar_green)}>
                        <Progress percent={70} hideText />
                        <div className={styles.progress_text}>
                            <strong>70 </strong>
                            approved
                        </div>
                    </div>
                    <div className={clsx(styles.progress_bar, styles.progress_bar_yellow)}>
                        <Progress percent={20} hideText />
                        <div className={styles.progress_text}>
                            <strong>20 </strong>
                            pending
                        </div>
                    </div>
                    <div className={clsx(styles.progress_bar, styles.progress_bar_red)}>
                        <Progress percent={10} hideText />
                        <div className={styles.progress_text}>
                            <strong>10 </strong>
                            rejected
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.footer}>
                {/* If pending show reject */}
                {data.status === 'pending' ? (
                    <Button className={styles.footer_button} color="green-outlined">
                        Reject Transaction
                    </Button>
                ) : (
                    <div></div>
                )}
                {/* If pending show approve, all approved show execute, approved/rejected show nudge */}
                {data.status !== 'pending' ? (
                    <Button className={styles.footer_button} color="orange">
                        Nudge
                    </Button>
                ) : data.status === 'pending' && data.pending_count === 0 ? (
                    <Button className={styles.footer_button} color="green">
                        Execute Transaction
                    </Button>
                ) : (
                    <Button className={styles.footer_button} color="green">
                        Approve Transaction
                    </Button>
                )}
            </div>
        </Popup>
    );
};

export default QueuedTransaction;
