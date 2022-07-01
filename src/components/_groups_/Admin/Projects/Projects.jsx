import React, { useEffect, useState } from 'react';
import cn from 'classnames';
import { projectTypes } from './projectTypes';
import { $get } from '@/http/$axios';
import Block from '@components/Block/Block';
import ProjectsItem from './ProjectsItem';
import './Projects.scss';

const Projects = (props = {}) => {
  const [type, setType] = useState(projectTypes.progress);
  const [data, setData] = useState([]);

  const media = {
    '< 400': 'small',
  };

  const fetchProjects = async (type) => {
    const { data } = await $get('./mockup/projects.json');
    setData(data[type]);
  };

  useEffect(() => {
    fetchProjects(type);
  }, [type]);

  return (
    <Block {...props} media={media} className="projects">
      <Block.Header>
        <Block.Title>Projects</Block.Title>
      </Block.Header>
      <div className="projects__tabs">
        <button
          className={cn('projects__tabs-btn', { active: type === projectTypes.progress })}
          onClick={setType.bind(null, projectTypes.progress)}
        >
          On Progress
        </button>
        <button
          className={cn('projects__tabs-btn', { active: type === projectTypes.upcoming })}
          onClick={setType.bind(null, projectTypes.upcoming)}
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
        {data.map(ProjectsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Projects;
