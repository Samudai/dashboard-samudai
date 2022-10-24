import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getDaoMembersResponse } from '../store/services/Dao/model';
import { Member } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { mockup_users } from 'root/mockup/users';
import { useLazyGetDaoMembersQuery } from 'store/services/Dao/dao';
import { useScrollbar } from 'hooks/useScrollbar';
import TeamInfo from 'components/@pages/team/elements/TeamInfo';
import TeamSidebar from 'components/@pages/team/elements/TeamSidebar';
import TeamUser from 'components/@pages/team/elements/TeamUser';
import Header from 'components/Header/Header';
import { IUser } from 'utils/types/User';
import styles from 'styles/pages/team.module.scss';

interface TeamProps {}

/* 
  Made only the design and output of the list of users. For information, 
  I do not have enough data from the backend: statistics and information about the user. 
  I hope it will not be a problem to adjust your data to my layout. 
*/

const Team: React.FC<TeamProps> = () => {
  const [candidatActive, setCandidatActive] = useState({} as Member); // On change
  // const [candidats, setCandidats] = useState<Member[]>(mockup_users); // Fetch user + statistic
  const { ref, isScrollbar } = useScrollbar<HTMLDivElement>(true); // For margin

  const [memberData, setMemberData] = useState<Member[]>([]);
  const [fetchTeamData, loading] = useLazyGetDaoMembersQuery();
  const { daoid } = useParams();
  const handleChangeActiveUser = (u: Member) => {
    setCandidatActive(u);
  };

  useEffect(() => {
    const fn = async () => {
      const teamData: getDaoMembersResponse = await fetchTeamData(daoid!).unwrap();
      console.log('team', teamData.data);
      setCandidatActive(teamData.data?.members[0]!);
      setMemberData(teamData.data?.members || []);
    };
    fn();
  }, [daoid]);

  return (
    <div className={clsx(styles.root, isScrollbar && styles.rootScrollbar)} ref={ref}>
      <Header className={styles.headerMain} hello />
      <div className={clsx('container', styles.container)}>
        <div className={styles.sidebar}>
          <TeamSidebar
            active={candidatActive}
            changeActiveUser={handleChangeActiveUser}
            users={memberData}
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
