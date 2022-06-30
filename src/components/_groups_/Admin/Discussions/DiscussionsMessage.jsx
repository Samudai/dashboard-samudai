import React from 'react';

const DiscussionsMessage = ({
  idx, user: { name }, text, timestamp
}) => {
  return (
    <li className="discussions-message" key={idx}>
      <p className="discussions-message__user-name">{name}</p>
      <p className="discussions-message__text">{text}</p>
      <p className="discussions-message__timestamp">{timestamp}</p>
    </li>
  );
}

export default DiscussionsMessage;