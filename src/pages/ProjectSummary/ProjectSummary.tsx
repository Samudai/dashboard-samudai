import { selectProjects } from 'store/features/projects/slice';
import { useTypedSelector } from 'hooks/useStore';
import NewProject from 'components/@popups/NewProject/NewProject';
import SummaryCalendar from 'components/@widgets/SummaryCalendar/SummaryCalendar';
import Header from 'components/Header/Header';
import ProjectCards from 'components/ProjectCards/ProjectCards';
import ProjectCategories from 'components/ProjectCategories/ProjectCategories';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import LayoutGridIcon from 'ui/SVG/LayoutGridIcon';
import LayoutRowIcon from 'ui/SVG/LayoutRowIcon';
import ChartIcons from 'ui/SVG/chart';
import { countProjectStatuses } from 'utils/comps/project';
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
              <div className="page-summary__layout-control">
                <button className="page-summary__layout-btn active">
                  <LayoutGridIcon />
                </button>
                <button className="page-summary__layout-btn">
                  <LayoutRowIcon />
                </button>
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
