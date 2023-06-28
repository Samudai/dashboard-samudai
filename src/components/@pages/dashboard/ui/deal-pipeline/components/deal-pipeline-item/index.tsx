import dayjs from 'dayjs';
import usePopup from 'hooks/usePopup';
import ViewForm from 'components/@popups/CreateForm/ViewForm';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import styles from './deal-pipeline-item.module.scss';

interface DealPipelineItemProps {
    name: string;
    date: string;
    item: any;
    form_id: string;
    response_id: string;
}

export const DealPipelineItem: React.FC<DealPipelineItemProps> = ({
    name,
    date,
    item,
    form_id,
    response_id,
}) => {
    const viewPopUp = usePopup();
    return (
        <li className={styles.root}>
            <div className={styles.colName}>
                <p className={styles.name}>{name}</p>
            </div>
            <div className={styles.colDate}>
                <div className={styles.row}>
                    <CalendarIcon className={styles.icon} />
                    <p className={styles.text}>{dayjs(date).format('ddd, D MMM, YYYY')}</p>
                </div>
            </div>
            <div className={styles.colTime}>
                <div className={styles.row}>
                    <ClockIcon className={styles.icon} />
                    <p className={styles.text}>{dayjs(date).format('hh:mm A')}</p>
                </div>
            </div>
            <div className={styles.colControls}>
                <Button color="green" className={styles.viewBtn} onClick={viewPopUp.open}>
                    {/* <div className={styles.markIcon}>
            <MarkIcon />
          </div> */}
                    <ArrowLeftIcon />
                    <span>View</span>
                </Button>
            </div>
            <PopupBox active={viewPopUp.active} onClose={viewPopUp.close}>
                <ViewForm
                    onClose={viewPopUp.close}
                    retreivedData={item}
                    form_id={form_id}
                    response_id={response_id}
                />
            </PopupBox>
        </li>
    );
};
