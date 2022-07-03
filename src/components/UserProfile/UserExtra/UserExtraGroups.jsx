import React from 'react';
import Members from '@ui/Members/Members';
import CommentsIcon from '@ui/SVG/CommentsIcon';
import data from './tempGroups';

const UserExtraGroups = (props) => {
  return (
    <ul className="user-groups">
      {data.map(team => (
        <li className="user-groups__team">
          <h4 className="user-groups__name">{team.name}</h4>
          <p className="user-groups__count">{team.members.length} Members</p>
          <div className="user-groups__members">
            <Members users={team.members} />
            <button className="user-groups__comments message">
              <CommentsIcon />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default UserExtraGroups;