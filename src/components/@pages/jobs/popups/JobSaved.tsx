import clsx from 'clsx';
import { useScrollbar } from 'hooks/useScrollbar';
import Popup from 'components/@popups/components/Popup/Popup';
import CloseButton from 'ui/@buttons/Close/Close';
import styles from '../styles/JobSaved.module.scss';
import { Opportunity } from 'utils/types/Jobs';
import JobSavedItem from '../JobSavedItem';

interface JobSavedProps {
  jobs: Opportunity[];
  onClose?: () => void;
}

const JobSaved: React.FC<JobSavedProps> = ({ jobs, onClose }) => {
  const { ref, isScrollbar } = useScrollbar<HTMLDivElement>();
  return (
    <Popup className={styles.root}>
      <header className={styles.head}>
        <h2 className={styles.title}>Saved Jobs</h2>
        <CloseButton className={styles.closeBtn} onClick={onClose} />
      </header>
      <div
        className={clsx('orange-scrollbar', styles.saved, isScrollbar && styles.savedPd)}
        ref={ref}
      >
        <ul className={styles.list}>
          {jobs.map(job => (
            <JobSavedItem 
              className={styles.item}
              title={job.title}
              skills={job.skills}
              payoutAmount={job.payout_amount}
              payoutCurrency={job.payout_currency}
              openTo={job.open_to}
              minPeople={job.req_people_count}
              department={job.department}
            />
          ))}
        </ul>
      </div>
    </Popup>
  );
};

export default JobSaved;
