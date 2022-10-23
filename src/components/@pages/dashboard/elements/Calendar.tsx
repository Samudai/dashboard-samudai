import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import dayjs from 'dayjs';
import { selectActiveDao } from 'store/features/common/slice';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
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
  const [fetchData, loading] = useRequest(async function () {
    const data = await gcalGetEvents(
      daoid!,
      new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(),
      new Date(new Date().setDate(new Date().getDate() + 30)).toISOString()
    );
    const obj: any = {};
    const output: { meetings: any; date: string }[] = [];
    // console.log('calendar data', data);
    // // const data = []
    // data.items.forEach((item: any) => {
    //   console.log(item);
    // data.push({
    //   title: item.summary,
    //   date: dayjs(item.start.dateTime),
    //   time: `${dayjs(item.start.dateTime).get('hour')} : ${dayjs(
    //     item.start.dateTime
    //   ).get('minute')}`,
    // });
    // });
    data?.items?.forEach((val: any) => {
      if (val.start.dateTime.slice(0, 10) in obj) {
        // console.log('calendar', val);
        output.forEach((item) => {
          if (item.date === val.start.dateTime.slice(0, 10)) {
            item.meetings.push({
              title: val.summary,
              date: dayjs(val.start.dateTime),
              time: `${dayjs(val.start.dateTime).get('hour')}:${dayjs(
                val.start.dateTime
              ).get('minute')}`,
            });
          }
        });
      } else {
        obj[val.start.dateTime.slice(0, 10)] = 1;
        output.push({
          meetings: [],
          date: val.start.dateTime.slice(0, 10),
        });
      }
    });
    // console.log('calendar output', output);
    setData(output);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
  }, [currentMonth, daoid]);

  return (
    <Block media={media} className="block-calendar">
      <Block.Header className="block-calendar__header">
        <Block.Title className="block-calendar__header-title">Calendar</Block.Title>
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

export default Calendar;
