import { useEffect, useState } from 'react';
import PeriodList from './elements/PeriodList';
import LogConcepts from './logs/LogConcepts';
import LogFiles from './logs/LogFiles';
import LogMerge from './logs/LogMerge';
import LogTask from './logs/LogTask';
import { Activity } from '@samudai_xyz/gateway-consumer-types/';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types/dist/types';
import dayjs from 'dayjs';
import { IProject } from 'utils/types/Project';
import styles from './styles/ActivityLogs.module.scss';

interface ActivityLogsProps {
    activity: Activity[];
}

const ActivityLogs: React.FC<ActivityLogsProps> = (activity) => {
    console.log(activity);
    const [data, setData] = useState<any>([]);

    const getUniqueDays = (data: any) => {
        const days: any = {};
        data.forEach((item: any) => {
            const date = dayjs(item.timestamp_property).format('YYYY-MM-DD');
            days[date] = [];
        });
        data.forEach((item: any) => {
            const date = dayjs(item.timestamp_property).format('YYYY-MM-DD');
            days[date].push(item);
        });

        setData(days);
    };

    useEffect(() => {
        getUniqueDays(activity.activity);
    }, [activity]);

    // dayjs(timestamp).format('YYYY-MM-DD')
    return (
        <div className={styles.root}>
            {activity?.activity?.length > 0 ? (
                Object.keys(data)?.map((day) => {
                    return (
                        <PeriodList date={day}>
                            {data[day].map((item: any) => {
                                return <LogMerge data={item} />;
                            })}
                        </PeriodList>
                    );
                })
            ) : (
                <p>No Activity</p>
            )}
            {/* <PeriodList date="2022-09-17">
        <LogTask />
        <LogFiles />
        <LogMerge />
        <LogConcepts />
      </PeriodList>
      <PeriodList date="2022-09-10">
        <LogMerge />
      </PeriodList> */}
        </div>
    );
};

export default ActivityLogs;
