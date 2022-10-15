import dayjs from 'dayjs';
import Button from 'ui/@buttons/Button/Button';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import styles from './styles/DealPipelineItem.module.scss';

interface DealPipelineItemProps {
  name: string;
  date: string;
}

const DealPipelineItem: React.FC<DealPipelineItemProps> = ({ name, date }) => {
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
        <Button color="green" className={styles.viewBtn}>
          <span>View</span>
        </Button>
      </div>
    </li>
  );
};

export default DealPipelineItem;
