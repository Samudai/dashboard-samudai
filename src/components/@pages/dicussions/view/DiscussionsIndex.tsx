import { useOutletContext } from 'react-router-dom';
import DiscussionsList from '../elements/DicussionsList';
import DiscussionItem from '../elements/DiscussionItem';
import { IDiscussion } from 'utils/types/Discussions';
import styles from '../styles/DiscussionsIndex.module.scss';

interface DiscussionsIndexProps {}

const DiscussionsIndex: React.FC<DiscussionsIndexProps> = (props) => {
  const items = useOutletContext<IDiscussion[]>();

  return (
    <DiscussionsList>
      {items.map((item) => (
        <DiscussionItem data={item} key={item.id} />
      ))}
    </DiscussionsList>
  );
};

export default DiscussionsIndex;
