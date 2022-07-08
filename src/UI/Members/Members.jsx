import React from 'react';
import cn from 'classnames';
import './Members.scss';

const Members = ({ className, users = [],  max = 4, hideMore }) => {
  let diff = Math.max(0, users.length - max);

  return (
    <div className={cn("members", className)}>
      <ul className="members__list">
        {users.slice(0, max).map((user, id) => (
          <li className="members__item" key={id}>
            <img src={user} alt="user" />
          </li>
        ))}
      </ul>
      {diff > 0 && !hideMore && (
        <button className="members__item members__more">
          <span>+{diff}</span>
        </button>
      )}
    </div>
  );
}

export default Members;