import LogHead from '../elements/LogHead';
import LogItem from '../elements/LogItem';
import { mockup_users } from 'root/mockup/users';

interface LogMergeProps {
  data: any;
}

const LogMerge: React.FC<LogMergeProps> = ({ data }) => {
  console.log('activity log', data);
  return (
    <LogItem icon="/img/icons/activity-doc.svg">
      <LogHead user={mockup_users[2]} data={data}>
        Task <span data-lavender>#45890</span> merged with <span data-orange>#45890</span>{' '}
        in “Fitness app Project”
      </LogHead>
    </LogItem>
  );
};

export default LogMerge;
