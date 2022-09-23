import clsx from 'clsx';
import { JobRole } from 'root/@types/Jobs';
import ArchiveIcon from 'ui/SVG/ArchiveIcon';
import styles from '../styles/JobItem.module.scss';

interface JobItemProps {
  placeholder?: boolean;
  title?: string;
  department?: string;
  minPeople?: number;
  tags?: string[];
  payoutAmount?: number;
  payoutCurrency?: string;
  openTo?: JobRole[]
}

const JobItem: React.FC<JobItemProps> = (props) => {
  return (
    <li className={clsx(styles.root, props.placeholder && styles.placeholder)}>
      <div data-col className={styles.colTitle} data-col-title="Jobs">
        <p className={styles.title}>{props.title}</p>
      </div>
      <div data-col className={styles.colDepartment} data-col-title="Department">
        <p className={styles.text}>{props.department}</p>
      </div>
      <div data-col className={styles.colPeople} data-col-title="Min of people">
        <p className={styles.text}>{props.minPeople}</p>
      </div>
      <div data-col className={styles.colTags} data-col-title="Tags"></div>
      <div data-col className={styles.colPayout} data-col-title="Payout">
        <p className={styles.text}>{props.payoutAmount + '' + props.payoutCurrency}</p>
      </div>
      <div data-col className={styles.colOpen} data-col-title="Open to">
        <p className={styles.text}>{props.openTo?.map(role => <span>{role}</span>)}</p>
      </div>
      <div data-col className={styles.colСontrols} data-col-title="">
        <button className={styles.archive}>
          <ArchiveIcon />
        </button>
      </div>
    </li>
  );
}

export default JobItem;