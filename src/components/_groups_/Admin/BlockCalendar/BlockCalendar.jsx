import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import MeetingCalendar from '@components/MeetingCalendar/MeetingCalendar';
import { $get } from '@/http/$axios';
import './BlockCalendar.scss';
import moment from 'moment';

const BlockCalendar = (props) => {
  const [data, setData] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(moment());

  const media = {
    '< 400': 'small',
  };

  const fetchData = async () => {
    const { data } = await $get('/mockup/calendar.json');
    setData(data);
  };

  useEffect(() => {
    fetchData();
  }, [currentMonth]);

  return (
    <Block {...props} media={media} className="block-calendar">
      <Block.Header className="block-calendar__header">
        <Block.Title className="block-calendar__header-title">Calendar</Block.Title>
      </Block.Header>
      <MeetingCalendar
        data={data}
        month={currentMonth}
        onChangeMonth={setCurrentMonth}
        className="block-calendar__calendar"
      />
    </Block>
  );
};

export default BlockCalendar;
