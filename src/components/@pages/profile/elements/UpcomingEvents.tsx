import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import clsx from 'clsx';
import { useLazyGetMemberEventsQuery } from 'store/services/Dashboard/dashboard';
import { DiscordEvent } from 'store/services/Dashboard/model';
import useRequest from 'hooks/useRequest';
import ReviewsSkeleton from 'components/@pages/dashboard/elements/Reviews/ReviewsSkeleton';
// import styles from 'components/@pages/profile/styles/ContributorEvents.module.scss';
import styles from 'components/@pages/dashboard/styles/Reviews.module.scss';
import Settings from 'components/@pages/profile/elements/SkillsIcon';
// import '../styles/UpcomingEvents.scss';
import 'components/@pages/profile/styles/Skills.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import { EventList } from 'components/events';
import FavoriteIcon from 'ui/SVG/FavoriteIcon';
import PenIcon from 'ui/SVG/PenIcon';
import { IEvent } from 'utils/types/Event';
import { getMemberId } from 'utils/utils';

const UpcomingEvents: React.FC = () => {
  const [data, setData] = useState<DiscordEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [getDiscordEvents] = useLazyGetMemberEventsQuery();
  const { memberid } = useParams();

  const [fetchData] = useRequest(async function () {
    setLoading(true);
    const response = await getDiscordEvents(getMemberId()).unwrap();
    setData(response?.data || []);
    console.log('response::', response);
    setLoading(false);
  });

  useEffect(() => {
    fetchData();
  }, []);

  const sameMember = getMemberId() === memberid;

  return data.length > 0 ? (
    <Block className="upcoming-events small">
      <Block.Header className="upcoming-events__header">
        <Block.Title>Upcoming Events</Block.Title>
      </Block.Header>
      <Block.Scrollable className="upcoming-events__content">
        {!loading && data.length > 0 && (
          <EventList className="upcoming-events__list" events={data} />
        )}
        {!loading && data.length === 0 && (
          <div style={{ color: 'white' }}>No upcoming events</div>
        )}
      </Block.Scrollable>
    </Block>
  ) : (
    <Block className={clsx(styles.root)}>
      <Block.Header>
        {/* <button className="dashboard-skills__edit" onClick={popup.open}>
          <PenIcon />
        </button> */}
      </Block.Header>
      <Block.Scrollable>
        <Skeleton loading={false} skeleton={<ReviewsSkeleton />}>
          <div className={styles.reviewsPreview} style={{ marginTop: '0px' }}>
            <h2 className={styles.reviewsPreviewTitle} style={{}}>
              Upcoming Events
            </h2>
            {sameMember && (
              <button className={styles.reviewsPreviewBtn1} onClick={() => {}}>
                <FavoriteIcon />
                <span>Add Skills</span>
              </button>
            )}
            <Settings style={{ height: '200px' }} />
          </div>
        </Skeleton>
      </Block.Scrollable>
      {/* <PopupBox active={popup.active} onClose={popup.close}>
        <SkillsAdd onClose={popup.close} changeSkills={setSkillsData} />
      </PopupBox> */}
    </Block>
  );
};

export default UpcomingEvents;
