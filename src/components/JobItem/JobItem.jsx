import React from 'react';
import cn from 'classnames';
import ArchiveIcon from '@ui/SVG/ArchiveIcon';
import LocationIcon from '@ui/SVG/LocationIcon';
import { getSkillItem } from '@/data/stack';
import { numberWithCommas } from '@/scripts/utils.js';
import './JobItem.scss';

const JobItem = ({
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
    <Component className={cn('job-item', className)}>
      <header className="job-item__header">
        <h3 className="job-item__header-title">{name}</h3>
        <button className={cn('job-item__header-save', { saved })} onClick={onSave}>
          <ArchiveIcon />
        </button>
      </header>
      <div className="job-item__stack">
        <ul className="job-item__stack-list">
          {stack.tech?.map((skillId) => {
            const item = getSkillItem(skillId);
            return item ? (
              <li className="job-item__stack-item" key={item.id}>
                <img src={item.icon} alt="item.name" />
                <span>{item.name}</span>
              </li>
            ) : null;
          })}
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
