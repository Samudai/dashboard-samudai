import React, { useEffect, useState } from 'react';
import axios from 'axios';
import dayjs from 'dayjs';
import useRequest from 'hooks/useRequest';
import MeetingCalendar from 'components/MeetingCalendar/MeetingCalendar';
import './BlockCalendar.scss';
import Block from 'components/Block/Block';

const BlockCalendar: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [currentMonth, setCurrentMonth] = useState<dayjs.Dayjs>(dayjs());
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get('/mockup/calendar.json');
    setData(data);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
  }, [currentMonth]);

  return (
    <Block media={media} className="block-calendar">
      <Block.Header className="block-calendar__header">
        <Block.Title className="block-calendar__header-title">
          Calendar
        </Block.Title>
      </Block.Header>
      <MeetingCalendar
        data={data}
        month={currentMonth}
        loading={loading}
        onChangeMonth={setCurrentMonth}
        className="block-calendar__calendar"
      />
    </Block>
  );
};

export default BlockCalendar;
