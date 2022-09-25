import clsx from 'clsx';
import dayjs from 'dayjs';
import { DiscussionTypeItem } from 'pages/Discussions/data';
import Members from 'ui/Members/Members';
import './DiscussionsListItem.scss';

interface DiscussionsListItemProps {
  className?: string;
  item: DiscussionTypeItem;
}

const DiscussionsListItem: React.FC<DiscussionsListItemProps> = ({ className, item }) => {
  return (
    <li className={clsx('discussions-item', className)}>
      <div className="discussions-item__wrapper">
        <div className="discussions-item__head">
          <div className="discussions-item__head-left">
            <h4 className="discussions-item__title">{item.title}</h4>
          </div>
          <div className="discussions-item__head-right">
            <span className="discussions-item__replice">{item.replice} Replice</span>
            <span className="discussions-item__participants">Participants</span>
          </div>
        </div>
        <div className="discussions-item__info">
          <div className="discussions-item__author">
            <p className="discussions-item__author-by">By</p>
            <div className="discussions-item__author-img">
              <img src={item.author.avatar} alt="avatar" className="img-cover" />
            </div>
            <p className="discussions-item__author-name">{item.author.name}</p>
          </div>
          <p className="discussions-item__time">{dayjs(item.created_at).fromNow()}</p>
          {/* <div className="discussions-item__members">
            <Members users={item.members} className="discussions-item__members-list" />
          </div> */}
        </div>
      </div>
    </li>
  );
};

export default DiscussionsListItem;
