import LogHead from '../elements/LogHead';
import LogItem from '../elements/LogItem';
import { mockup_users } from 'root/mockup/users';

interface LogMergeProps {}

const LogMerge: React.FC<LogMergeProps> = (props) => {
  return (
    <LogItem icon="/img/icons/activity-doc.svg">
      <LogHead user={mockup_users[2]} addedAt="2022-09-18T08:12:58.391Z">
        Task <span data-lavender>#45890</span> merged with <span data-orange>#45890</span>{' '}
        in “Fitness app Project”
      </LogHead>
    </LogItem>
  );
};

export default LogMerge;
