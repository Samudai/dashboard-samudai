import moment, { Moment } from 'moment';
import { CalendarProjects } from '../types';

export const titleDays = [
  { id: 0, name: 'Mon' },
  { id: 1, name: 'Tue' },
  { id: 2, name: 'Wed' },
  { id: 3, name: 'Thu' },
  { id: 4, name: 'Fri' },
  { id: 5, name: 'Sat' },
  { id: 6, name: 'Sun' },
];

export const formatDateToDay = (date: Moment) => {
  return date.format('DD');
};

export const getCurrentWeeks = (currentMonth: Moment, projects: CalendarProjects) => {
  const days: number[] = [];
  for (let project of projects) {
    let date = moment(project.date);
    if (!currentMonth.isSame(date, 'month')) {
      continue;
    }
    let day = date.weekday();
    if (!days.includes(day)) {
      days.push(day);
    }
  }
  return days;
};

export const getCurrentProjects = (currentMonth: Moment, projects: CalendarProjects) => {
  return projects.filter((project) => {
    if (!moment(project.date).isSame(currentMonth, 'month')) {
      return false;
    }
    return true;
  });
};

export const getCurrentDateProject = (currentDate: Moment, projects: CalendarProjects) => {
  return projects.find((project) => {
    if (moment(project.date).isSame(currentDate)) {
      return project;
    }
  });
};
