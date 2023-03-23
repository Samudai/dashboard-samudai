import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProjectResponse, TeamMemberResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import { mockup_projects } from 'root/mockup/projects';
import { selectActiveDao, selectRoles } from 'store/features/common/slice';
import { useLazyGetDaoMemberInfoQuery } from 'store/services/Dao/dao';
import { useGetProjectByMemberIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { returnData } from 'components/@pages/dashboard/popups/Activity/logs/LogMerge';
import styles2 from 'components/@pages/profile/styles/Projects.module.scss';
import styles1 from 'components/UserProfile/styles/UserStat.module.scss';
import { ProjectCard } from 'components/project';
import ProjectActive from 'components/project/elements/ProjectActive';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import ChartIcons from 'ui/SVG/chart';
import SkillList from 'ui/SkillList/SkillList';
import { getMemberId } from 'utils/utils';
import TeamChart from './TeamChart';
import TeamFiles from './TeamFiles';
import TeamUpdate from './TeamUpdate';
import styles from '../styles/TeamInfo.module.scss';


interface TeamInfoProps {
  user: TeamMemberResponse;
}

const TeamInfo: React.FC<TeamInfoProps> = ({ user }) => {
  const sliderSettings: SwiperProps = {
    slidesPerView: 1,
    allowTouchMove: false,
    modules: [Pagination, Navigation],
    navigation: {
      prevEl: '.' + styles.projectPrev,
      nextEl: '.' + styles.projectNext,
    },
    pagination: {
      clickable: true,
      el: '.' + styles.projectPag,
      bulletClass: styles.projectPagItem,
      bulletActiveClass: styles.projectPagItemActive,
    },
  };
  const { daoid } = useParams();
  const [fetchMember, loading1] = useLazyGetDaoMemberInfoQuery();
  const [selectedMember, setSelectedMember] = useState({} as TeamMemberResponse);
  const roles = useTypedSelector(selectRoles);
  const activeDAO = useTypedSelector(selectActiveDao);
  const dispatch = useTypedDispatch();

  const payload = {
    member_id: getMemberId(),
    daos: [
      {
        dao_id: activeDAO,
        roles,
      },
    ],
  };

  const [getProjects, { data, isSuccess }] = useGetProjectByMemberIdMutation({
    fixedCacheKey: activeDAO,
  });

  const fetchProjects = async () => {
    getProjects(payload)
      .unwrap()
      .then((res) => {})
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    // fetchProjects();
    if(!data){
      fetchProjects();
    }
    console.log('Dao Changed to', activeDAO);
  }, [activeDAO, roles]);

  useEffect(() => {
    const fn = async () => {
      const memberData: any = await fetchMember({
        daoId: daoid!,
        memberId: user?.member?.member_id,
      },true).unwrap();
      console.log('team memdata', memberData);
      setSelectedMember(memberData.data);
    };
    user?.member?.member_id && fn();
  }, [user?.member?.member_id, daoid]);

  return (
    <ul className={styles.root}>
      {/* Tasks */}
      <li className={styles.tasks}>
        <div className={clsx(styles.tasksCol, styles.tasksColBlocks)}>
          <div
            className={clsx(styles1.blocksItem, styles.blocksItem)}
          >
            <div className={styles1.blocksHead}>
              <h4
                className={styles1.blocksTitle}
                style={{ color: '#ddc3f5', font: '500 16px/1.25 "Lato", sans-serif' }}
              >
                Closed Tasks
              </h4>
              <ChartIcons.FavoriteChart className={styles1.blocksIcon} data-lavender />
            </div>
            <div className={styles1.blocksData}>
              <p
                className={styles1.blocksValue}
                style={{ font: '900 24px/1 "Lato", sans-serif', marginTop: '5px' }}
              >
                {selectedMember?.projects
                  ?.filter((val) => val.access !== 'hidden')
                  ?.reduce((a, b) => a + (b?.completed_task_count || 0), 0)}
              </p>
              {/* <p className={styles.blocksPercentage} data-lavender>
              +12%
            </p> */}
            </div>
          </div>
          <div className={clsx(styles1.blocksItem, styles.blocksItem)}>
            <div className={styles1.blocksHead}>
              <h4
                className={styles1.blocksTitle}
                style={{ color: '#B2FFC3', font: '500 16px/1.25 "Lato", sans-serif' }}
              >
                Open Tasks
              </h4>
              <ChartIcons.FavoriteChart className={styles1.blocksIcon} data-green />
            </div>
            <div className={styles1.blocksData}>
              <p
                className={styles1.blocksValue}
                style={{ font: '900 24px/1 "Lato", sans-serif', marginTop: '5px' }}
              >
                {selectedMember?.projects
                  ?.filter((val) => val.access !== 'hidden')
                  ?.reduce((a, b) => a + (b?.task_count || 0), 0)}
              </p>
              {/* <p className={styles.blocksPercentage} data-lavender>
              +12%
            </p> */}
            </div>
          </div>
        </div>
      </li>
      {/* <div className={styles1.root}>
        <ul className={styles1.list}>
          <li className={styles1.item} key={1}>
            <div className={styles1.itemWrapper}>
              <div className={styles1.itemContent}>
                <ChartIcons.FavoriteChart className={styles1.itemIcon} />
                <p className={styles1.itemInfo}>
                  <strong>{10}</strong>
                  <span>{10}</span>
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div> */}
      {/* Projects */}
      <li className={styles.projects}>
        <h3 className={styles.title}>Active projects</h3>
        <div className={styles.projectsSlider}>
          <Swiper className={styles.projectsSwiper} {...sliderSettings}>
            {data?.data
              ?.filter((project) => project.completed === false)
              .slice(0, 3)
              .map((project) => (
                <SwiperSlide className={styles.projectsSlide} key={project.project_id}>
                  <ProjectActive project={project} />
                </SwiperSlide>
              ))}
          </Swiper>
          <div className={styles.projectControls}>
            <NavButton className={clsx(styles.projectPrev)} />
            <div className={styles.projectPag}></div>
            <NavButton className={clsx(styles.projectNext)} variant="next" />
          </div>
        </div>
        {/* <div className={styles2.body}>
          <ul className={clsx(styles2.list, true && styles2.listRow)}>
            {data?.data
              ?.filter((project) => project.completed === false)
              .slice(0, 3)
              .map((project, id) => (
                <ProjectCard
                  className={styles2.card}
                  variant={'row'}
                  project={project}
                  key={id}
                  pinned={project?.pinned}
                  board
                />
              ))}
          </ul>
        </div> */}
      </li>
      {/* Skills */}
      <li className={styles.skills}>
        <h3 className={styles.title}>Skills</h3>
        {/* Start */}
        {/* {selectedMember.skills && selectedMember.skills.length > 0 ? (
          <SkillList
            className={styles.skillsList}
            skills={selectedMember?.skills}
            hideCross
          />
        ) : (
          <p className={styles.noInfo}>No skills.</p>
        )} */}
        {/* END */}
        <SkillList
          className={styles.skillsList}
          skills={selectedMember &&
            selectedMember.skills &&
            selectedMember.skills.length > 0 ? selectedMember.skills : []}
          hideCross
        />
        {/* <SkillList className={styles.skillsList} skills={[] || user.skills} /> */}
      </li>
      {/* Bounty */}
      {/* <li className={styles.bounty}>
        <h3 className={clsx(styles.title, styles.titleBounty)}>
          Tips/Bounty <span data-orange>$154,00</span>
        </h3>
      </li> */}
      {/* Updates */}
      <li className={styles.updates}>
        <h3 className={styles.title}>Recent Activity</h3>
        <ul className={styles.updatesList}>
          {selectedMember &&
            selectedMember.last_activity &&
            selectedMember.last_activity.length > 0 ? (
          <ul className={styles.updatesList}>
            {selectedMember?.last_activity?.map((item: any, id: number) => {
              return (
                <TeamUpdate key={id}>
                  {returnData(item, selectedMember?.member?.name!)}
                </TeamUpdate>
              );
            })}
          </ul>
        ) : (
          <p className={styles.noInfo}>No actions yet.</p>
        )}
        </ul>

        {/* {selectedMember &&
        selectedMember.last_activity &&
        selectedMember.last_activity.length > 0 ? (
          <ul className={styles.updatesList}>
            {selectedMember?.last_activity?.map((item: any, id: number) => {
              return (
                <TeamUpdate key={id}>
                  {returnData(item, selectedMember?.member?.name!)}
                </TeamUpdate>
              );
            })}
          </ul>
        ) : (
          <p className={styles.noInfo}>No actions yet.</p>
        )} */}
      </li>
    </ul>
  );
};

export default TeamInfo;