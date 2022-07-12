import React from 'react';
import clsx from 'clsx';
import ArchiveIcon from '@ui/SVG/ArchiveIcon';
import LocationIcon from '@ui/SVG/LocationIcon';
import { numberWithCommas } from '@/scripts/utils';
import './JobItem.scss';

const JobItem: React.FC<any> = ({
  className,
  name,
  stack = {},
  bounty,
  experience,
  type,
  saved,
  onSave = null,
  component = 'li',
}) => {
  const Component = component;

  return (
    <Component className={clsx('job-item', className)}>
      <header className="job-item__header">
        <h3 className="job-item__header-title">{name}</h3>
        <button className={clsx('job-item__header-save', { saved })} onClick={onSave}>
          <ArchiveIcon />
        </button>
      </header>
      <div className="job-item__stack">
        <ul className="job-item__stack-list">
          {stack.tech?.map((tech) => (
              <li className="job-item__stack-item" key={tech.id}>
                <img src={tech.icon} alt="item.name" />
                <span>{tech.name}</span>
              </li>
            ))}
        </ul>
      </div>
      <ul className="job-item__info">
        <li className="job-item__info-item">
          <span className="job-item__info-name">Experience</span>
          <span className="job-item__info-value">{experience} Years</span>
        </li>
        <li className="job-item__info-item">
          <span className="job-item__info-name">Bounty</span>
          <span className="job-item__info-value">
            <span>$</span>
            {numberWithCommas(bounty)}
          </span>
        </li>
        <li className="job-item__info-item job-item__info-item_location">
          <LocationIcon className="job-item__info-icon" />
          <span className="job-item__info-value">{type}</span>
        </li>
      </ul>
    </Component>
  );
};

export default JobItem;
