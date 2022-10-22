import PeriodList from './elements/PeriodList';
import LogFiles from './logs/LogFiles';
import LogMerge from './logs/LogMerge';
import LogTask from './logs/LogTask';
import { IProject } from 'utils/types/Project';
import styles from './styles/ActivityLogs.module.scss';
import LogConcepts from './logs/LogConcepts';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types/dist/types';

interface ActivityLogsProps {
  project: ProjectResponse;
}

const ActivityLogs: React.FC<ActivityLogsProps> = (props) => {
  return (
    <div className={styles.root}>
      <PeriodList date="2022-09-17">
        <LogTask />
        <LogFiles />
        <LogMerge />
        <LogConcepts />
      </PeriodList>
      <PeriodList date="2022-09-10">
        <LogMerge />
      </PeriodList>
    </div>
  );
};

export default ActivityLogs;
