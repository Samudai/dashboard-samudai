import React, { memo } from 'react';
import LinkIcon from 'ui/SVG/LinkIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import '../styles/UserControls.scss';

interface UserInfoProps {
  call?: boolean;
  feed?: boolean;
}

const UserControls: React.FC<UserInfoProps> = memo(({ call, feed }) => {
  return (
    <div className="user-controls">
      {call && (
        <button className="user-controls__btn user-controls__btn_call">
          <PersonAddIcon />
          <span>Connect</span>
        </button>
      )}
      {feed && (
        <a
          href="/#"
          target="_blank"
          className="user-controls__btn user-controls__btn_feed"
        >
          <LinkIcon />
          <span>Go to feed</span>
        </a>
      )}
    </div>
  );
});

export default UserControls;
