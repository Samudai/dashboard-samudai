import { Member, TeamMemberResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import { mockup_projectFiles } from 'root/mockup/files';
import { mockup_projects } from 'root/mockup/projects';
import ProjectActive from 'components/project/elements/ProjectActive';
import NavButton from 'ui/@buttons/NavButton/NavButton';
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

  return (
    <ul className={styles.root}>
      {/* Tasks */}
      <li className={styles.tasks}>
        <div className={styles.tasksCol}>
          <div className={styles.taskValue}>
            <h3>16</h3>
            <p>Closed Tasks</p>
          </div>
          <div className={styles.taskChart}>
            {/* <TeamChart
              data={Array.from({ length: 15 }).map((_, id) => ({
                date: `2022-09-${id + 1}`,
                value: tryRandomInt(10, 100),
              }))}
            /> */}
          </div>
        </div>
        <div className={styles.tasksCol}>
          <div className={styles.taskValue}>
            <h3>10</h3>
            <p>Open Tasks</p>
          </div>
          <div className={styles.taskChart}>
            {/* <TeamChart
              data={Array.from({ length: 15 }).map((_, id) => ({
                date: `2022-09-${id + 1}`,
                value: tryRandomInt(10, 100),
              }))}
              color="rgb(178, 255, 195)"
            /> */}
          </div>
        </div>
      </li>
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
        <SkillList className={styles.skillsList} skills={[]} />
        {/* <SkillList className={styles.skillsList} skills={[] || user.skills} /> */}
      </li>
      {/* Bounty */}
      <li className={styles.bounty}>
        <h3 className={clsx(styles.title, styles.titleBounty)}>
          Tips/Bounty <span data-orange>$154,00</span>
        </h3>
      </li>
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
            {/* {
              user.last_activity.map(activity => {
                return (

                )
              })
            } */}
            <TeamUpdate.Title>
              <span data-name>Davea Balter</span> uploaded 1 files in{' '}
              <span data-project>Fitness app Project</span>
            </TeamUpdate.Title>
            <TeamUpdate.Date date="2022-09-21T19:53:58.916Z" />
            <TeamUpdate.Content>
              <TeamFiles files={mockup_projectFiles.slice(0, 1)} />
            </TeamUpdate.Content>
          </TeamUpdate>
          {/* >>> Second Item */}
          <TeamUpdate>
            <TeamUpdate.Title>
              <span data-name>Davea Balter</span> <span data-action>mark as</span>{' '}
              <span data-status="done">Done</span>{' '}
              <span data-action>Animationd in Fitness app Project</span>
            </TeamUpdate.Title>
            <TeamUpdate.Date date="2022-09-21T16:10:58.916Z" />
          </TeamUpdate>
          {/* >>> Third Item */}
          <TeamUpdate>
            <TeamUpdate.Title>
              <span data-name>Davea Balter</span> uploaded 3 files in{' '}
              <span data-project>Sleep app project</span>
            </TeamUpdate.Title>
            <TeamUpdate.Date date="2022-08-20T11:53:24.216Z" />
            <TeamUpdate.Content>
              <TeamFiles files={mockup_projectFiles.slice(3, 6)} />
            </TeamUpdate.Content>
          </TeamUpdate>
        </ul>
      </li>
    </ul>
  );
};

export default TeamInfo;
