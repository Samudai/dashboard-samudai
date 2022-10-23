import { getTime } from 'utils/utils';

const DiscussionsMessage: React.FC<any> = ({ idx, sender, content, created_at }) => {
  return (
    <li className="dao-discussions-message" key={idx}>
      <p className="dao-discussions-message__user-name">{sender.username.slice(0, 20)}</p>
      <p className="dao-discussions-message__text">{content}</p>
      <p className="dao-discussions-message__timestamp">{getTime(created_at)}</p>
    </li>
  );
};

export default DiscussionsMessage;
