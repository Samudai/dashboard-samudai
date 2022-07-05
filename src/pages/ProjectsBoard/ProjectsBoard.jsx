import React from 'react';
import { useSelector } from 'react-redux';
import { getProjectsState } from '@/store/selectors';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import Header from '@components/Header/Header';
import Board from '@components/Board/Board';
import './ProjectsBoard.scss';

const ProjectsBoard = (props) => {
  const { data, isLoading } = useSelector(getProjectsState);
  return (
    <div className="page-pb">
      <Header title="DAO Projects 👋" />
      <div className="page-pb__content">
        <div className="container page-pb__container">
          <RouteHeader className="page-pb__header" title="Projects Board">
            <Button className="page-pb__header-btn" color="green">
              <PlusIcon />
              <span>New Project</span>
            </Button>
          </RouteHeader>
        </div>
        <div className="container page-pb__body">
          <Board data={!isLoading ? data : []} />
        </div>
      </div>
    </div>
  );
};

export default ProjectsBoard;
