import { useEffect, useState } from 'react';
import moment, { Moment } from 'moment';
import Block from '@components/Block/Block';
import MeetingCalendar from '@components/MeetingCalendar/MeetingCalendar';
import './Schedule.scss';
import axios from 'axios';

const Schedule = () => {
  const [data, setData] = useState<any[]>([]);
  const [month, setMonth] = useState<Moment>(moment());

  const fetchSchedule = async () => {
    const { data } = await axios.get<any[]>('/mockup/calendar.json');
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
