const DiscussionsMessage: React.FC<any> = ({ idx, text, timestamp }) => {
  return (
    <li className="dao-discussions-message" key={idx}>
      {/* <p className="dao-discussions-message__user-name">{name}</p> */}
      <p className="dao-discussions-message__text">{text}</p>
      <p className="dao-discussions-message__timestamp">{timestamp}</p>
    </li>
  );
};

export default DiscussionsMessage;
