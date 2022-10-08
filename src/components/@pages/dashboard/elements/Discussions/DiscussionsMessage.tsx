const DiscussionsMessage: React.FC<any> = ({ idx, sender_id, content, created_at }) => {
  return (
    <li className="dao-discussions-message" key={idx}>
      <p className="dao-discussions-message__user-name">{sender_id.slice(0, 5)}</p>
      <p className="dao-discussions-message__text">{content}</p>
      <p className="dao-discussions-message__timestamp">{created_at}</p>
    </li>
  );
};

export default DiscussionsMessage;
