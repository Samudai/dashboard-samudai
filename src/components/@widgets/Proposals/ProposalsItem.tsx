import clsx from 'clsx';
import Progress from 'ui/Progress/Progress';
import ArrowDownIcon from 'ui/SVG/ArrowDownIcon';

const ProposalsItem = ({
  idx,
  img,
  action,
  votesFor,
  votesAgainst,
  status,
}: any) => {
  return (
    <li className="proposals-item" key={idx}>
      <div className="proposals-item__col proposals-item__col-info">
        <img className="proposals-item__img" style={{ backgroundColor: img }} />
        <p className="proposals-item__action">{action}</p>
      </div>
      <div className="proposals-item__col proposals-item__col-progress">
        <div className="proposals-item__progress proposals-item__progress_for">
          <Progress
            percent={(votesFor / (votesFor + votesAgainst || 1)) * 100}
          />
          <p>
            <strong>{votesFor}</strong> votes for
          </p>
        </div>
        <div className="proposals-item__progress proposals-item__progress_against">
          <Progress
            percent={(votesAgainst / (votesFor + votesAgainst || 1)) * 100}
          />
          <p>
            <strong>{votesAgainst}</strong> votes against
          </p>
        </div>
      </div>
      <div className="proposals-item__col proposals-item__col-status">
        <div className={clsx('proposals-item__status', status)}>{status}</div>
      </div>
      {/* <div className="proposals-item__col proposals-item__col-controls">
        <button className="proposals-item__btn">
          <ArrowDownIcon />
        </button>
        <button className="proposals-item__btn">
          <ArrowDownIcon />
        </button>
      </div> */}
    </li>
  );
};

export default ProposalsItem;
