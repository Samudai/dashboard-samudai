import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  selectActiveDao,
  selectEventPopUp,
  selectGuildId,
  setEventPopUp,
} from 'store/features/common/slice';
import { useLazyGetGuildEventsQuery } from 'store/services/Dashboard/dashboard';
import { DiscordEvent } from 'store/services/Dashboard/model';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import EventPopup from 'components/@popups/EventPopup/EventPopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import { gcalDataArrange, gcalGetEvents } from 'utils/calendar/googleCal';
import ExpectedEventsItem from './ExpectedEventsItem';
import ExpectedEventsSkeleton from './ExpectedEventsSkeleton';
import '../../styles/ExpectedEvents.scss';

const ExpectedEvents: React.FC = () => {
  const eventPopup = usePopup();
  const { daoid } = useParams();
  const dispatch = useTypedDispatch();
  const [getDiscordEvents] = useLazyGetGuildEventsQuery();
  const activeDAO = useTypedSelector(selectActiveDao);
  const eventPopupBool = useTypedSelector(selectEventPopUp);
  const guildId = useTypedSelector(selectGuildId);
  const [data, setData] = useState<DiscordEvent[]>([]);
  const [gData, setGData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const response = await getDiscordEvents(guildId!).unwrap();
    setData(response?.data || []);
  });

  const [fetchGData, loading1] = useRequest(async function () {
    const data = await gcalGetEvents(
      daoid!,
      new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(),
      new Date(new Date().setDate(new Date().getDate() + 30)).toISOString()
    );
    const output = gcalDataArrange(data);
    // console.log('calendar output', output);
    setGData(output);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
    fetchGData();
  }, [daoid]);

  return (
    <Block media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Upcoming Events</Block.Title>
        <Block.Link onClick={() => dispatch(setEventPopUp({ eventPopUp: true }))} />
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="expected-events__list"
          component="ul"
          loading={loading}
          skeleton={<ExpectedEventsSkeleton />}
        >
          {data?.slice(0, 3).map((item) => (
            <ExpectedEventsItem {...item} key={item.id} />
          ))}
        </Skeleton>
        <PopupBox
          active={eventPopupBool}
          onClose={() => dispatch(setEventPopUp({ eventPopUp: false }))}
        >
          <EventPopup
            onClose={() => dispatch(setEventPopUp({ eventPopUp: false }))}
            dData={data}
            gData={gData}
          />
        </PopupBox>
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
