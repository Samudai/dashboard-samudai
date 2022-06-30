import React, { useEffect } from 'react';
import cn from 'classnames';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '@/store/widgetFeatures/projects/projectAsync';
import { clearProjectItems } from '@/store/widgetFeatures/projects/projectSlice.js';
import { getProjectsState } from '@/store/widgetFeatures/selectors';
import { projectTypes } from '@/store/widgetFeatures/projects/projectTypes';
import Block from '@components/Block/Block';
import ProjectsItem from './ProjectsItem';
import './Projects.scss';

const Projects = (props = {}) => {
  const dispatch = useDispatch();
  const { type, items } = useSelector(getProjectsState);

  const media = {
    '< 400': 'small',
  };

  const onClick = (type) => {
    return (e) => {
      dispatch(fetchProjects(type));
    };
  };

  useEffect(() => {
    dispatch(fetchProjects(projectTypes.progress));
    return () => dispatch(clearProjectItems());
  }, []);

  return (
    <Block {...props} media={media} className="projects">
      <Block.Header>
        <Block.Title>Projects</Block.Title>
      </Block.Header>
      <div className="projects__tabs">
        <button
          className={cn('projects__tabs-btn', { active: type === projectTypes.progress })}
          onClick={onClick(projectTypes.progress)}
        >
          On Progress
        </button>
        <button
          className={cn('projects__tabs-btn', { active: type === projectTypes.upcoming })}
          onClick={onClick(projectTypes.upcoming)}
        >
          Upcoming
        </button>
      </div>
      <Block.Scrollable component="ul" className="projects__list">
        <li className="projects-item projects-item_title">
          <div className="projects-item__col projects-item__col_name">
            <h5 className="projects-item__title">Project Name</h5>
          </div>
          <div className="projects-item__col projects-item__col_start-date">
            <h5 className="projects-item__title">Start Date</h5>
          </div>
          <div className="projects-item__col projects-item__col_end-date">
            <h5 className="projects-item__title">End Date</h5>
          </div>
          <div className="projects-item__col projects-item__col_progress">
            <h5 className="projects-item__title">Project Progress</h5>
          </div>
        </li>
        {items.map(ProjectsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Projects;
