import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Member, TeamMemberResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import { mockup_projectFiles } from 'root/mockup/files';
import { mockup_projects } from 'root/mockup/projects';
import { useLazyGetDaoMemberInfoQuery } from 'store/services/Dao/dao';
import { returnData } from 'components/@pages/dashboard/popups/Activity/logs/LogMerge';
import styles1 from 'components/UserProfile/styles/UserStat.module.scss';
import ProjectActive from 'components/project/elements/ProjectActive';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import InformationIcon from 'ui/SVG/InformationIcon';
import ChartIcons from 'ui/SVG/chart';
import SkillList from 'ui/SkillList/SkillList';
import { tryRandomInt } from 'utils/random';
import { IUser } from 'utils/types/User';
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

  useEffect(() => {
    const fn = async () => {
      const memberData: any = await fetchMember({
        daoId: daoid!,
        memberId: user?.member?.member_id,
      }).unwrap();
      console.log('team memdata', memberData);
      setSelectedMember(memberData.data);
    };
    user?.member?.member_id && fn();
  }, [user?.member?.member_id, daoid]);

  return (
    <ul className={styles.root}>
      {/* Tasks */}
      <li className={styles.tasks}>
        <div className={styles.tasksCol}>
          <div
            className={styles1.blocksItem}
            style={{
              marginRight: '100px',
              minWidth: '150px',
            }}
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
                {selectedMember?.projects?.reduce(
                  (a, b) => a + (b?.completed_task_count || 0),
                  0
                )}
              </p>
              {/* <p className={styles.blocksPercentage} data-lavender>
              +12%
            </p> */}
            </div>
          </div>
          <div className={styles1.blocksItem} style={{ minWidth: '150px' }}>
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
                {selectedMember?.projects?.reduce((a, b) => a + (b?.task_count || 0), 0)}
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
            {mockup_projects.slice(0, 3).map((project) => (
              <SwiperSlide className={styles.projectsSlide} key={project.id}>
                {/* <ProjectActive project={project} /> */}
              </SwiperSlide>
            ))}
          </Swiper>
          <div className={styles.projectControls}>
            <NavButton className={clsx(styles.projectPrev)} />
            <div className={styles.projectPag}></div>
            <NavButton className={clsx(styles.projectNext)} variant="next" />
          </div>
        </div>
      </li>
      {/* Skills */}
      <li className={styles.skills}>
        <h3 className={styles.title}>Skills</h3>
        <SkillList className={styles.skillsList} skills={selectedMember?.skills} />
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
        <h3 className={styles.title}>Latest Update</h3>
        <ul className={styles.updatesList}>
          {/* 
            I don’t know what specific integration will be, 
            according to the idea, here you need to check 
            the type of update in the array and display the 
            desired title + content.
          */}
          {/* >>> First Item */}
          <TeamUpdate>
            {selectedMember?.last_activity?.map((item: any) => {
              return (
                <TeamUpdate.Content>
                  {returnData(item, selectedMember?.member?.name!)}
                </TeamUpdate.Content>
              );
            })}
            {/* <TeamUpdate.Title>
              <span data-name>Davea Balter</span> uploaded 1 files in{' '}
              <span data-project>Fitness app Project</span>
            </TeamUpdate.Title>
            <TeamUpdate.Date date="2022-09-21T19:53:58.916Z" /> */}
            {/* <TeamUpdate.Content>
              <TeamFiles files={mockup_projectFiles.slice(0, 1)} />
            </TeamUpdate.Content> */}
          </TeamUpdate>
          {/* >>> Second Item */}
          {/* <TeamUpdate>
            <TeamUpdate.Title>
              <span data-name>Davea Balter</span> <span data-action>mark as</span>{' '}
              <span data-status="done">Done</span>{' '}
              <span data-action>Animationd in Fitness app Project</span>
            </TeamUpdate.Title>
            <TeamUpdate.Date date="2022-09-21T16:10:58.916Z" />
          </TeamUpdate> */}
          {/* >>> Third Item */}
          {/* <TeamUpdate>
            <TeamUpdate.Title>
              <span data-name>Davea Balter</span> uploaded 3 files in{' '}
              <span data-project>Sleep app project</span>
            </TeamUpdate.Title>
            <TeamUpdate.Date date="2022-08-20T11:53:24.216Z" />
            <TeamUpdate.Content>
              <TeamFiles files={mockup_projectFiles.slice(3, 6)} />
            </TeamUpdate.Content>
          </TeamUpdate> */}
        </ul>
      </li>
    </ul>
  );
};

export default TeamInfo;
