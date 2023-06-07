import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReviewsSkeleton from '../Reviews/ReviewsSkeleton';
import clsx from 'clsx';
import dayjs from 'dayjs';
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
import styles from 'components/@pages/dashboard/styles/Reviews.module.scss';
import EventPopup from 'components/@popups/EventPopup/EventPopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import { gcalDataArrange, gcalGetEvents } from 'utils/calendar/googleCal';
import ExpectedEventsItem from './ExpectedEventsItem';
import ExpectedEventsSkeleton from './ExpectedEventsSkeleton';
import '../../styles/ExpectedEvents.scss';
import Button from 'ui/@buttons/Button/Button';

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
  const [finalEvents, setFinalEvents] = useState<any>([]);
  const [googleData, setGoogleData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const response = await getDiscordEvents(guildId!,true).unwrap();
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
    const meetingsFlat: any[] = [];
    output?.map((item) => {
      item.meetings.map((meeting: any) => {
        // console.log('calendar popup', meeting.popup);
        meetingsFlat.push(meeting.popup);
      });
    });
    // console.log('calendar popup', meetingsFlat);
    setGoogleData(meetingsFlat);
  });

  useEffect(() => {
    // const collatedEvents = [...events];
    const collatedEvents = [...data, ...googleData];
    setFinalEvents(collatedEvents);
    // console.log('calendar final', finalEvents);
    // console.log('calendar collated', collatedEvents);
  }, [googleData, data]);

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
    fetchGData();
  }, [daoid]);

  return finalEvents?.length > 0 ? (
    <Block media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Upcoming Events</Block.Title>
        <Block.Link onClick={() => dispatch(setEventPopUp({ eventPopUp: true }))} />
      </Block.Header>
      <Block.Scrollable>
        {/* <div className="events-empty">
            <img 
                className="events-empty__img"
                src="/img/events-calendar.svg"
                alt="calendar"
            />

            <p className="events-empty__text">
                You expected events and meetings
                from Discord and Google Calendar
                will appear here.
            </p>

            <Button
                className="events-empty__addBtn"
                color="orange-outlined"
            >
                <span>Connect Calendar</span>
            </Button>
        </div> */}
        
        <Skeleton
          className="expected-events__list"
          component="ul"
          loading={loading}
          skeleton={<ExpectedEventsSkeleton />}
        >
          {finalEvents
            .filter(
              (events: {
                scheduled_start_timestamp:
                  | string
                  | number
                  | Date
                  | dayjs.Dayjs
                  | null
                  | undefined;
              }) =>
                dayjs(events.scheduled_start_timestamp).isSame(dayjs()) ||
                dayjs(events.scheduled_start_timestamp).isAfter(dayjs())
            )
            ?.slice(0, 3)
            .map((item: any, index: number) => (
              <ExpectedEventsItem {...item} key={index} />
            ))}
        </Skeleton>
        <PopupBox
          className={'eventCreate'}
          active={eventPopupBool}
          onClose={() => dispatch(setEventPopUp({ eventPopUp: false }))}
        >
          <EventPopup
            onClose={() => dispatch(setEventPopUp({ eventPopUp: false }))}
            dData={data}
            gData={gData}
            contributor={false}
            fetchDData={fetchGData}
          />
        </PopupBox>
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
          <header>
            <div className={styles.reviewsPreview} style={{ marginTop: '0px' }}>
              <h2
                className={styles.reviewsPreviewTitle}
                style={{ font: '600 24px/1.125 "Lato", sans-serif' }}
              >
                Upcoming Events
              </h2>
              {
                <div style={{ color: '#fdc087', marginTop: '100px' }}>
                  No Events to display
                </div>
              }
              <CalendarIcon style={{ height: '200px' }} />
            </div>
          </header>
        </Skeleton>
      </Block.Scrollable>
      {/* <PopupBox active={popup.active} onClose={popup.close}>
        <SkillsAdd onClose={popup.close} changeSkills={setSkillsData} />
      </PopupBox> */}
    </Block>
  );
};

export default ExpectedEvents;
