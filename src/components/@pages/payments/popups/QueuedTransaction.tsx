import Popup from 'components/@popups/components/Popup/Popup';
import styles from '../styles/QueuedTransaction.module.scss';
import Sprite from 'components/sprite';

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
                    <span className={styles.body_details_item__info}>Thu, 2st May,2022</span>
                </div>
                <div className={styles.body_details_item}>
                    <span className={styles.body_details_item__title}>Type</span>
                    <span className={styles.body_details_item__info}>Project</span>
                </div>
                <div className={styles.body_details_item}>
                    <span className={styles.body_details_item__title}>Initiated by</span>
                    <span className={styles.body_details_item__info}>@alenawilliams01</span>
                </div>
            </div>
            <ul className={styles.body_list}>
                <li className={styles.body_list_item}>
                    <span className={styles.body_list__title}>Wallet Address</span>
                    <span className={styles.body_list__title}>Currency</span>
                    <span className={styles.body_list__title}>Amount</span>
                </li>
                {dummyTransactions.map((txn, i) => (
                    <li className={styles.body_list_item} key={i}>
                        <span className={styles.body_list__info} style={{ color: '#FDC087' }}>
                            {txn.address}
                        </span>
                        <span className={styles.body_list__info}>{txn.currency}</span>
                        <span className={styles.body_list__info}>{txn.amount}</span>
                    </li>
                ))}
            </ul>
        </Popup>
    );
};

export default QueuedTransaction;
