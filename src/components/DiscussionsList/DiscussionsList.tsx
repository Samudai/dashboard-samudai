import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { DiscussionType } from 'pages/Discussions/data';
import Block from 'components/Block/Block';
import DiscussionsListItem from './DiscussionsListItem';
import './DiscussionsList.scss';

interface DiscussionsListProps {
  list: DiscussionType[];
  selected: string | null;
}

const DiscussionsList: React.FC<DiscussionsListProps> = ({ list, selected }) => {
  const filtered =
    selected === null ? list : list.filter((item) => item.topic === selected);

  return (
    <Block className="discussions-list">
      <Block.Scrollable className="discussions-list__list" component="ul">
        {filtered.map((project) =>
          project.list.map((item) => <DiscussionsListItem key={item.id} item={item} />)
        )}
      </Block.Scrollable>
    </Block>
  );
};

export default DiscussionsList;
