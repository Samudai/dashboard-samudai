import { IProject } from 'root/@types/Project';
import { ProjectAPI } from 'root/api/ProjectAPI';
import Block from 'components/Block/Block';
import ProjectCard from 'components/ProjectCard/ProjectCard';
import Members from 'ui/Members/Members';
import Progress from 'ui/Progress/Progress';
import CopySuccess from 'ui/SVG/CopySuccess';
import ChartIcons from 'ui/SVG/chart';
import './LastActiveProject.scss';

interface LastActiveProjectProps {
  project: IProject;
}

const LastActiveProject: React.FC<LastActiveProjectProps> = ({ project }) => {
  const contributors = ProjectAPI.getContributorsAll(project);
  const progress = ProjectAPI.getProgress(project);
  const status = ProjectAPI.countStatus(project);

  return (
    <Block className="last-active-project">
      <Block.Header className="last-active-project__header">
        <Block.Title className="last-active-project__title">Active Project</Block.Title>
      </Block.Header>
      <Block.Scrollable className="last-active-project__content">
        <ProjectCard className="last-active-project__card" project={project} />
        <div className="last-active-project__data">
          <p className="last-active-project__data-title">Team Members</p>
          <Members
            users={contributors.map((c) => c.avatar)}
            className="last-active-project__members"
          />
          <p className="last-active-project__data-title last-active-project__data-title_progress">
            Project Progress
          </p>
          <div className="last-active-project__progress">
            <span className="last-active-project__progress-value">
              {progress.toFixed()}%
            </span>
            <Progress percent={progress} className="last-active-project__progress-line" />
          </div>
        </div>
        <ul className="last-active-project__statuses">
          <li className="last-active-project__status">
            <div className="last-active-project__status-icon">
              <ChartIcons.FavoriteChart className='--violet' />
            </div>
            <h3 className="last-active-project__status-total">{status['In Work']}</h3>
            <p className="last-active-project__status-desc">In Progress Tasks</p>
          </li>
          <li className="last-active-project__status">
            <div className="last-active-project__status-icon">
              <CopySuccess className='--green' />
            </div>
            <h3 className="last-active-project__status-total">{status.Done}</h3>
            <p className="last-active-project__status-desc">Completed Tasks</p>
          </li>
        </ul>
      </Block.Scrollable>
    </Block>
  );
};

export default LastActiveProject;
