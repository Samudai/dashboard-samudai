import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import MeetingCalendar from '@components/MeetingCalendar/MeetingCalendar';
import { $get } from '@/http/$axios';
import './Schedule.scss';

const Schedule = (props) => {
  const [data, setData] = useState([]);
  const [month, setMonth] = useState(Date.now());

  const fetchSchedule = async () => {
    const { data } = await $get('./mockup/calendar.json');
    setData(data);
  };

  useEffect(() => {
    fetchSchedule();
  }, [month]);

  return (
    <Block className="schedule">
      <Block.Header>
        <Block.Title>Upcoming schedule</Block.Title>
      </Block.Header>
      <MeetingCalendar
        data={data}
        month={month}
        onChangeMonth={setMonth}
        className="schedule__meetings"
      />
    </Block>
  );
};

export default Schedule;
