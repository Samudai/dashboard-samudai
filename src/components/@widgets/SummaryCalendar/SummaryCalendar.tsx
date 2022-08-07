import { selectProjects } from 'store/features/projects/slice';
import { useTypedSelector } from 'hooks/useStore';
import ProjectCalendar from 'components/ProjectCalendar/ProjectCalendar';
import RenderBlockSummury from 'components/ProjectCalendar/render/RenderBlockSummury';
import './SummaryCalendar.scss';
import Block from 'components/Block/Block';

const SummaryCalendar: React.FC = () => {
  const { data: projects } = useTypedSelector(selectProjects);
  return (
    <Block className="summary-calendar">
      <Block.Header>
        <Block.Title>Projects</Block.Title>
      </Block.Header>
      <Block.Scrollable className="summary-calendar__board">
        <ProjectCalendar projects={projects} renderBlock={RenderBlockSummury} />
      </Block.Scrollable>
    </Block>
  );
};

export default SummaryCalendar;
