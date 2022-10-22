import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ActivityPopup from '../../popups/Activity/ActivityPopup';
import axios from 'axios';
import { useLazyGetActivityQuery } from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import RecentActivityItem from './ActivityItem';
import ActivitySkeleton from './ActivitySkeleton';
import '../../styles/Activity.scss';

const Activity: React.FC = (props = {}) => {
  const { active, open, close } = usePopup();
  const [data, setData] = useState<any[]>([]);
  const { daoid } = useParams();
  const [getActivity, { isLoading }] = useLazyGetActivityQuery();

  // const [fetchData, loading] = useRequest(async function () {
  //   const { data } = await axios.get<any[]>('/mockup/activity.json');
  //   setData(data);
  // });

  const getTime = (timestamp: number) => {
    const now = Date.now();
    const diff = (now - timestamp) / 60;
    if (diff < 60) {
      return `${diff} minutes ago`;
    }
    const time = new Date(timestamp);
    const mins = time.getMinutes();
    const hours = time.getHours();
    const am = hours > 12 ? 'PM' : 'AM';
    if (diff < 24 * 60 * 60) return `${hours}:${mins} ${am}`;
    return `${time.getDate()}/${time.getMonth()}/${time.getFullYear()}`;
  };

  const removeFirstWord = (str: any) => {
    const indexOfSpace = str.indexOf(' ');

    if (indexOfSpace === -1) {
      return '';
    }

    return str.substring(indexOfSpace + 1);
  };

  useEffect(() => {
    getActivity(daoid!)
      .unwrap()
      .then((res) => {
        console.log('activity', res);
        const data = res.data.activity.map((item, id) => {
          return {
            idx: id,
            img: item.member.profile_picture,
            name: item.member.username,
            action: removeFirstWord(item.action),
            time: getTime(item.timestamp),
          };
        });
        console.log('activity resp', data);
        setData(data);
      });
  }, [daoid]);

  return (
    <Block className="activity">
      <Block.Header>
        <Block.Title>Recent Activity</Block.Title>
        <Block.Link onClick={open} />
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="activity__list"
          component="ul"
          loading={isLoading}
          skeleton={<ActivitySkeleton />}
        >
          {data.map(RecentActivityItem)}
        </Skeleton>
      </Block.Scrollable>
      <PopupBox active={active} onClose={close}>
        <ActivityPopup />
      </PopupBox>
    </Block>
  );
};

export default Activity;
