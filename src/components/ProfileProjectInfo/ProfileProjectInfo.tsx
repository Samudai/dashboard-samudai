import { IProject } from 'root/@types/Project';
import AllProjects from 'components/@widgets/AllProjects/AllProjects';
import LastActiveProject from 'components/@widgets/LastActiveProject/LastActiveProject';
import './ProfileProjectInfo.scss';

interface ProfileProjectInfoProps {
  project: IProject;
}

const ProfileProjectInfo: React.FC<ProfileProjectInfoProps> = ({ project }) => {
  return (
    <div className="profile-project-info">
      <div className="profile-project-info__left">
        <LastActiveProject project={project} />
      </div>
      <div className="profile-project-info__right">
        <AllProjects />
      </div>
    </div>
  );
};

export default ProfileProjectInfo;
