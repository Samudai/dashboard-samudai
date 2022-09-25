import clsx from 'clsx';
import { JobRole } from 'utils/types/Jobs';
import ArchiveIcon from 'ui/SVG/ArchiveIcon';
import styles from './styles/JobItem.module.scss';

interface JobItemProps {
  placeholder?: boolean;
  title?: string;
  department?: string;
  minPeople?: number;
  tags?: string[];
  payoutAmount?: number;
  payoutCurrency?: string;
  openTo?: JobRole[];
}

const TAGS_MAX = 2;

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
      <div data-col className={styles.colTags} data-col-title="Tags">
        {/* 
          Tags do not have icons. If, as planned, you need to display skills, 
          you need to specify the corresponding title in the figma.
        */}
        <ul className={styles.tags}>
          {props.tags?.slice(0, TAGS_MAX).map((tag) => (
            <li className={styles.tagsItem} key={tag}>
              {tag}
            </li>
          ))}
          {(props.tags || []).length > TAGS_MAX && (
            <li className={styles.tagsMax}>+{(props.tags || []).length - TAGS_MAX}</li>
          )}
        </ul>
      </div>
      <div data-col className={styles.colPayout} data-col-title="Payout">
        <p className={styles.text}>{props.payoutAmount + '' + props.payoutCurrency}</p>
      </div>
      <div data-col className={styles.colOpen} data-col-title="Open to">
        <p className={styles.text}>
          {props.openTo?.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </p>
      </div>
      <div data-col className={styles.colСontrols} data-col-title="">
        <button className={styles.archive}>
          <ArchiveIcon />
        </button>
      </div>
    </li>
  );
};

export default JobItem;
