import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectGuildId } from '../../../../store/features/common/slice';
import { gcalDataArrange } from '../../../../utils/calendar/googleCal';
import axios from 'axios';
import dayjs from 'dayjs';
import { selectActiveDao } from 'store/features/common/slice';
import { useLazyGetGuildEventsQuery } from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import EventPopup from 'components/@popups/EventPopup/EventPopup';
import Block from 'components/Block/Block';
import MeetingCalendar from 'components/MeetingCalendar/MeetingCalendar';
import { gcalGetEvents } from 'utils/calendar/googleCal';
import '../styles/Calendar.scss';

const Calendar: React.FC = () => {
  const { daoid } = useParams();
  const localData = localStorage.getItem('signUp');
  const parsedData = !!localData && JSON.parse(localData);
  const member_id = !!parsedData && parsedData.member_id;
  const [data, setData] = useState<any[]>([]);
  const [currentMonth, setCurrentMonth] = useState<dayjs.Dayjs>(dayjs());
  const activeDAO = useTypedSelector(selectActiveDao);
  const eventPopup = usePopup();
  const [fetchData, loading] = useRequest(async function () {
    const data = await gcalGetEvents(
      daoid!,
      new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(),
      new Date(new Date().setDate(new Date().getDate() + 30)).toISOString()
    );
    const output = gcalDataArrange(data);
    // console.log('calendar output', output);
    setData(output);
  });

  const guildId = useTypedSelector(selectGuildId);
  const [getDiscordEvents] = useLazyGetGuildEventsQuery();
  const [dData, setDData] = useState<any[]>([]);
  const [fetchDData, loading1] = useRequest(async function () {
    const response = await getDiscordEvents(guildId!).unwrap();
    setDData(response?.data || []);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
  }, [currentMonth, daoid]);

  return (
    <Block media={media} className="block-calendar">
      <Block.Header className="block-calendar__header">
        <Block.Title className="block-calendar__header-title">Calendar</Block.Title>
        <Block.Link onClick={eventPopup.open} />
      </Block.Header>
      <MeetingCalendar
        data={data}
        month={currentMonth}
        loading={loading}
        onChangeMonth={setCurrentMonth}
        className="block-calendar__calendar"
      />
      <EventPopup
        active={eventPopup.active}
        onClose={eventPopup.close}
        gData={data}
        dData={dData}
      />
    </Block>
  );
};

export default Calendar;
