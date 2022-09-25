import { NavLink } from 'react-router-dom';
import { IClanInfoApplication } from 'root/@types/Clan';
import UserSkill from 'ui/UserSkill/UserSkill';
import styles from '../../styles/Widgets.module.scss';

interface ClanApplicationsProps {
  applications: IClanInfoApplication[];
}

const ClanApplications: React.FC<ClanApplicationsProps> = ({ applications }) => {
  return (
    <div className={styles.widget}>
      <header className={styles.header}>
        <h3 className={styles.title}>Recent Applications</h3>
      </header>
      <div className={styles.content}>
        <ul className={styles.aplList}>
          {applications.map((apl) => (
            <li className={styles.aplItem} key={apl.id}>
              {/* Head */}
              <div className={styles.aplhead}>
                <h4 className={styles.aplTitle}>{apl.title}</h4>
                <NavLink to="#" className={styles.aplLink}>
                  View Application
                </NavLink>
              </div>
              {/* Skills */}
              <div className={styles.aplSkills}>
                <ul className={styles.aplSkillsList}>
                  {/* {apl.skills.slice(0, 3).map((skill) => (
                    <UserSkill
                      skill={skill}
                      key={skill.id}
                      className={styles.aplSkillsItem}
                    />
                  ))} */}
                  {apl.skills.length > 3 && (
                    <div className={styles.aplSkillsMore}>+{apl.skills.length - 3}</div>
                  )}
                </ul>
              </div>
              {/* Rows */}
              <ul className={styles.aplRow}>
                <li className={styles.aplCol}>
                  <p className={styles.aplProp}>Min of people</p>
                  <p className={styles.aplValue}>{apl.min_people}</p>
                </li>
                <li className={styles.aplCol}>
                  <p className={styles.aplProp}>Payout</p>
                  <p className={styles.aplValue}>{apl.payout}</p>
                </li>
              </ul>

              <ul className={styles.aplRow}>
                <li className={styles.aplCol}>
                  <p className={styles.aplProp}>Open to</p>
                  <p className={styles.aplValue}>{apl.open_roles.join(', ')}</p>
                </li>
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ClanApplications;
