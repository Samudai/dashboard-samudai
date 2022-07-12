
import { useTypedSelector } from '@hooks/useStore';
import { selectProjects } from '@store/features/projects/projectsSlice';
import { sliceProjectItems, countProjectProgress } from '@/scripts/utils/projects';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import Header from '@components/Header/Header';
import ProjectCategories from '@components/ProjectCategories/ProjectCategories';
import ProjectCards from '@components/ProjectCards/ProjectCards';
import CalendarSummary from '@components/_groups_/ProjectSummury/SummaryCalendar/SummaryCalendar';
import './ProjectSummary.scss';
import ChartIcons from '@ui/SVG/chart';

const ProjectSummary = () => {
  const { data: projects } = useTypedSelector(selectProjects);

  return (
    <div className="page-summary">
      <Header hello />
      <div className="page-summary__content">
        <div className="container page-summary__container">
          <RouteHeader title={projects.length + ' Total Projects'}>
            <div className="page-summary__rate">
              <p className="page-summary__rate-name">On time completed rate</p>
              <p className="page-summary__rate-value">90%</p>
              <div className="page-summary__rate-stat">
                <ChartIcons.Increase />
                <span>3.1%</span>
              </div>
            </div>
          </RouteHeader>
          <div className="page-summary__categories">
            <ProjectCategories projects={countProjectProgress(projects)} />
          </div>
          <div className="page-summary__cards">
            <ProjectCards projects={projects.slice(0, 6)} />
          </div>
          <CalendarSummary />
        </div>
      </div>
    </div>
  );
};

export default ProjectSummary;
