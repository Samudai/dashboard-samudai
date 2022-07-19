import { countProjectStatuses } from 'utils/comps/project';
import { selectProjects } from 'store/features/projects/projectsSlice';
import { useTypedSelector } from 'hooks/useStore';
import Header from 'components/Header/Header';
import ProjectCards from 'components/ProjectCards/ProjectCards';
import ProjectCategories from 'components/ProjectCategories/ProjectCategories';
import { NewProject } from 'components/@popups';
import { SummaryCalendar } from 'components/@widgets';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ChartIcons from 'ui/SVG/chart';
import './ProjectSummary.scss';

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
            <ProjectCategories projects={countProjectStatuses(projects)} />
          </div>
          <div className="page-summary__cards">
            <ProjectCards projects={projects.slice(0, 6)} />
          </div>
          <SummaryCalendar />
        </div>
      </div>
      <NewProject />
    </div>
  );
};

export default ProjectSummary;
