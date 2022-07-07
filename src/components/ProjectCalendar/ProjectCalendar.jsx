import React, { useEffect, useRef, useState } from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import Calendar from '@components/Calendar/Calendar';
import { CalendarLabel } from '../MeetingCalendar/MeetingCalendarElements';
import NavButton from '@ui/NavButton/NavButton';
import ProjectCalendarCell from './ProjectCalendarCell';
import './ProjectCalendar.scss';

const ProjectCalendar = ({ className, renderBlock, projects }) => {
  const currentRef = useRef(0);
  const [month, setMonth] = useState(new Date());
  useEffect(() => {
    currentRef.current = 0;
  });
  return (
    <Block className={cn('project-calendar', className)}>
      <Calendar
        onlyCurrentMonth
        elementTitle={false}
        elementLabel={CalendarLabel}
        elementCell={(cellProps) => (
          <ProjectCalendarCell
            {...cellProps}
            currentRef={currentRef}
            renderBlock={renderBlock}
            data={projects}
          />
        )}
        elementPrevBtn={({ onPrev }) => <NavButton onClick={onPrev} />}
        elementNextBtn={({ onNext }) => <NavButton onClick={onNext} type="next" />}
      />
    </Block>
  );
};

export default ProjectCalendar;
