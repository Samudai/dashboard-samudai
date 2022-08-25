import React from 'react';
import CallIcon from 'ui/SVG/CallIcon';
import LinkIcon from 'ui/SVG/LinkIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import './UserControls.scss';

interface UserInfoProps {
  call?: boolean;
  feed?: boolean;
}

const UserControls: React.FC<UserInfoProps> = ({ call, feed }) => {
  return (
    <div className="user-controls">
      {call && (
        <button className="user-controls__btn user-controls__btn_call">
          <PersonAddIcon />
          <span>Connect</span>
        </button>
      )}
      {feed && (
        <a href="/#" target="_blank" className="user-controls__btn user-controls__btn_feed">
          <LinkIcon />
          <span>Go to feed</span>
        </a>
      )}
    </div>
  );
};

export default UserControls;
