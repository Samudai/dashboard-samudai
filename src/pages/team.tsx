import { useState } from 'react';
import clsx from 'clsx';
import { IUser } from 'utils/types/User';
import { mockup_users } from 'root/mockup/users';
import { useScrollbar } from 'hooks/useScrollbar';
import TeamInfo from 'components/@pages/team/elements/TeamInfo';
import TeamSidebar from 'components/@pages/team/elements/TeamSidebar';
import TeamUser from 'components/@pages/team/elements/TeamUser';
import Header from 'components/Header/Header';
import styles from 'styles/pages/team.module.scss';

interface TeamProps {}

/* 
  Made only the design and output of the list of users. For information, 
  I do not have enough data from the backend: statistics and information about the user. 
  I hope it will not be a problem to adjust your data to my layout. 
*/

const Team: React.FC<TeamProps> = () => {
  const [candidatActive, setCandidatActive] = useState<IUser>(mockup_users[0]); // On change
  const [candidats, setCandidats] = useState<IUser[]>(mockup_users); // Fetch user + statistic
  const { ref, isScrollbar } = useScrollbar<HTMLDivElement>(true); // For margin

  const handleChangeActiveUser = (u: IUser) => {
    setCandidatActive(u);
  };

  return (
    <div className={clsx(styles.root, isScrollbar && styles.rootScrollbar)} ref={ref}>
      <Header className={styles.headerMain} hello />
      <div className={clsx('container', styles.container)}>
        <div className={styles.sidebar}>
          <TeamSidebar
            active={candidatActive}
            changeActiveUser={handleChangeActiveUser}
            users={candidats}
          />
        </div>
        <div className={styles.content}>
          <div className={styles.teamInfo}>
            {[TeamUser, TeamInfo].map((Component) => (
              <Component user={candidatActive} key={Component.name} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
