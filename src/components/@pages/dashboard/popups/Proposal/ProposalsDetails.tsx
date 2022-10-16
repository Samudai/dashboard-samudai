import dayjs from 'dayjs';
import Popup from 'components/@popups/components/Popup/Popup';
import Progress from 'ui/Progress/Progress';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import LinkIcon from 'ui/SVG/LinkIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import WorldIcon from 'ui/SVG/WorldIcon';
import styles from '../../styles/ProposalsDetails.module.scss';

interface ProposalsDetailsProps {
  createAvailable?: boolean;
  onClose?: () => void;
}

const ProposalsDetails: React.FC<ProposalsDetailsProps> = ({
  createAvailable,
  onClose,
}) => {
  return (
    <Popup
      className={styles.root}
      onClose={onClose}
      header={<h3 className={styles.title}>Request for verification of ABToken</h3>}
    >
      {/* Head */}
      <div className={styles.head}>
        <p className={styles.headStatus} data-status={'Pending'.toLowerCase()}>
          Pending
        </p>
        {createAvailable ? (
          <button className={styles.headBtn}>
            <PlusIcon />
            <span>Add Discussion</span>
          </button>
        ) : (
          <button className={styles.headBtn} data-discuss>
            <span>Discussions</span>
            <ArrowLeftIcon />
          </button>
        )}
      </div>
      {/* Info */}
      <ul className={styles.info}>
        <li className={styles.infoItem}>
          <p className={styles.infoTtl}>
            <CalendarIcon />
            <span>Start Date</span>
          </p>
          <p className={styles.infoValue}>{dayjs().format('ddd, Do MMM, YYYY')}</p>
        </li>
        <li className={styles.infoItem}>
          <p className={styles.infoTtl}>
            <CalendarIcon />
            <span>End Date</span>
          </p>
          <p className={styles.infoValue}>{dayjs().format('ddd, Do MMM, YYYY')}</p>
        </li>
        <li className={styles.infoItem}>
          <p className={styles.infoTtl}>Voting Type</p>
          <p className={styles.infoValue}>Quadratic Voting</p>
        </li>
        <li className={styles.infoItem}>
          <p className={styles.infoTtl}>Author</p>
          <p className={styles.infoValue}>
            <div className={styles.infoUser}>
              <img src="/mockup/img/user-1.png" alt="img-cover" />
            </div>
            @alenawilliams01
          </p>
        </li>
        <li className={styles.infoItem}>
          <p className={styles.infoTtl}>
            <WorldIcon data-world />
          </p>
          <a href="https://site.com/shots/" className={styles.infoLink}>
            https://site.com/shots/
            <LinkIcon />
          </a>
        </li>
      </ul>
      {/* Voting */}
      <ul className={styles.voting}>
        <li className={styles.votingItem + ' ' + styles.votingItemTitle}>
          <div className={styles.votingCol + ' ' + styles.votingColTtl} data-title="Voting Choices"></div>
          <div className={styles.votingCol + ' ' + styles.votingColData} data-title="Voted For"></div>
          <div className={styles.votingCol + ' ' + styles.votingColData} data-title="Votes Against  "></div>
        </li>
        {Array.from({ length: 5 }).map((_, id) => (
          <li className={styles.votingItem} key={id}>
            <div className={styles.votingCol + ' ' + styles.votingColTtl}>
              <p className={styles.votingTitle}>Membership</p>
            </div>
            <div className={styles.votingCol + ' ' + styles.votingColData}>
              <Progress percent={64} className={styles.votingProgress} hideText />
              <p className={styles.votingInfo}>
                <strong>120</strong> votes
              </p>
            </div>
            <div className={styles.votingCol + ' ' + styles.votingColData}>
              <Progress percent={12} className={styles.votingProgress} hideText />
              <p className={styles.votingInfo}>
                <strong>60</strong> votes
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Popup>
  );
};

export default ProposalsDetails;
