import React from 'react';
import { useSelector } from 'react-redux';
import { getProjectsState } from '@/store/selectors';
import Block from '@components/Block/Block';
import ProjectCalendar from '@components/ProjectCalendar/ProjectCalendar';
import RenderBlockSummury from '@components/ProjectCalendar/render/RenderBlockSummury';
import './SummaryCalendar.scss';

const SummaryCalendar = (props) => {
  const { data: projects } = useSelector(getProjectsState);
  return (
    <Block {...props} className="summary-calendar">
      <Block.Header>
        <Block.Title>Projects</Block.Title>
      </Block.Header>
      <Block.Scrollable className="summary-calendar__board">
        <ProjectCalendar 
          projects={projects} 
          renderBlock={RenderBlockSummury}
        />
      </Block.Scrollable>
    </Block>
  );
}

export default SummaryCalendar;