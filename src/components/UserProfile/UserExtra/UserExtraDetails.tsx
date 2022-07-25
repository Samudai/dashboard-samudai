import dayjs from 'dayjs';
import { UserData } from 'store/features/user/userTypes';
import EducationIcon from 'ui/SVG/EducationIcon';
import LangIcon from 'ui/SVG/LangIcon';
import SidebarIcons from 'ui/SVG/sidebar';

const UserExtraDetails: React.FC<UserData> = ({
  createdAt,
  education,
  langs,
}) => {
  const date = dayjs(createdAt);
  const dateFormatted = date.format('DD/MM/Y');
  const dateFromNow = date.fromNow();

  return (
    <ul className="user-details__list">
      <li className="user-details__item">
        <div className="user-details__icon">
          <SidebarIcons.Dashboard className="user-details__icon_dashboard" />
        </div>
        <div className="user-details__info">
          <h4>Join Date</h4>
          <p>
            {dateFromNow}, on {dateFormatted}
          </p>
        </div>
      </li>
      <li className="user-details__item">
        <div className="user-details__icon">
          <EducationIcon className="user-details__icon_education" />
        </div>
        <div className="user-details__info">
          <h4>Education</h4>
          <p>{education}</p>
        </div>
      </li>
      <li className="user-details__item">
        <div className="user-details__icon">
          <LangIcon className="user-details__icon_langs" />
        </div>
        <div className="user-details__info">
          <h4>Languages</h4>
          <p>{langs.join(', ')}</p>
        </div>
      </li>
    </ul>
  );
};

export default UserExtraDetails;
