import React from 'react';
import cn from 'classnames';
import ArrowDownIcon from '@ui/SVG/ArrowDownIcon';

const ProposalsItem = ({
  idx, img, action, votesFor, 
  votesAgainst, status
}) => {
  return (
    <li className="proposals-item" key={idx}>
      <div className="proposals-item__col proposals-item__col-info">
        <img className="proposals-item__img" style={{ backgroundColor: img }} />
        <p className="proposals-item__action">{action}</p>
      </div>
      <div className="proposals-item__col proposals-item__col-progress">
        <div className="proposals-item__progress proposals-item__progress_for">
          <div className="progress">
            <span className="progress-line"></span>
          </div>
          <p><strong>{votesFor}</strong> votes for</p>
        </div>
        <div className="proposals-item__progress proposals-item__progress_against">
          <div className="progress">
            <span className="progress-line"></span>
          </div>
          <p><strong>{votesAgainst}</strong> votes against</p>
        </div>
      </div>
      <div className="proposals-item__col proposals-item__col-status">
        <div className={cn("proposals-item__status", status)}>{status}</div>
      </div>
      <div className="proposals-item__col proposals-item__col-controls">
        <button className="proposals-item__btn">
          <ArrowDownIcon />
        </button>
        <button className="proposals-item__btn">
          <ArrowDownIcon />
        </button>
      </div>
    </li>
  );
}

export default ProposalsItem;