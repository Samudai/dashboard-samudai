import React from 'react';
import { useSelector } from 'react-redux';
import { getProjectsState } from '@/store/selectors';
import ChartSVG, { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import Header from '@components/Header/Header';
import ProjectCategories from '@components/ProjectCategories/ProjectCategories';
import './ProjectSummary.scss';

const ProjectSummary = (props) => {
  const { data: projects } = useSelector(getProjectsState);

  const getTotalProjects = (items) => {
    return items.reduce((sum, project) => {
      return sum + project.items.length;
    }, 0);
  };

  return (
    <div className="page-summary">
      <Header hello />
      <div className="page-summary__content">
        <div className="container page-summary__container">
          <RouteHeader title={getTotalProjects(projects) + ' Total Projects'}>
            <div className="page-summary__rate">
              <p className="page-summary__rate-name">On time completed rate</p>
              <p className="page-summary__rate-value">90%</p>
              <div className="page-summary__rate-stat">
                <ChartSVG icon={chartSvgIcons.increase} />
                <span>3.1%</span>
              </div>
            </div>
          </RouteHeader>
          <div className="page-summary__categories">
            <ProjectCategories projects={projects} /> 
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectSummary;
