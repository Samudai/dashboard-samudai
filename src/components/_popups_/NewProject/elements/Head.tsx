import './Head.scss';

const Head: React.FC = () => (
  <div className="new-project__head popup__head">
    <img
      src={require('@images/icons/handshake.png')}
      alt="handshake"
      className="popup__icon"
    />
    <h4 className="popup__title">
      Add <span>New</span> Project
    </h4>
  </div>
);

export default Head;
