import { getTime } from 'utils/utils';

export const DiscussionsMessage: React.FC<any> = ({ message_id, sender, content, created_at }) => {
    return (
        <li className="dao-discussions-message" key={message_id}>
            <p
                className="dao-discussions-message__user-name"
                style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}
            >
                <div>{sender?.name.split(' ')?.[0]}</div>
                <div
                    className="dao-discussions-message__user-name-time"
                    style={{ color: '#52585e', font: '400 14px/1.25 "Lato", sans-serif' }}
                >
                    {getTime(created_at)}
                </div>
            </p>
            <p className="dao-discussions-message__text">{content}</p>
            <p className="dao-discussions-message__timestamp">{getTime(created_at)}</p>
        </li>
    );
};
