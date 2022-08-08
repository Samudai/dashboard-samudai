import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import NavButton from 'ui/NavButton/NavButton';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import ActiveProjectsCard from './ActiveProjectsCard';
import ActiveProjectsInfo from './ActiveProjectsInfo';
import './ActiveProjects.scss';
import Block from 'components/Block/Block';

const ActiveProjects: React.FC = () => {
  const data = useTypedSelector(selectUserData);

  const swiperSettings: SwiperProps = {
    slidesPerView: 1,
    modules: [Pagination, Navigation],
    allowTouchMove: false,
    pagination: {
      clickable: true,
      el: '.active-projects__pagination',
      bulletElement: 'button',
      type: 'bullets',
    },
    navigation: {
      prevEl: '.active-projects__btn_prev',
      nextEl: '.active-projects__btn_next',
    },
  };

  return (
    <Block className="active-projects">
      <Block.Header>
        <Block.Title>Active Projects</Block.Title>
        <button className="active-projects__btn-all">
          <span>View all Projects</span>
          <ArrowLeftIcon />
        </button>
      </Block.Header>
      <Block.Scrollable className="active-projects__scrollable">
        <Swiper className="active-projects__swiper" {...swiperSettings}>
          {data?.projects.map((project) => (
            <SwiperSlide className="active-projects__slide" key={project.name}>
              <div className="active-projects__slide-content">
                <ActiveProjectsCard {...project} />
                <ActiveProjectsInfo {...project} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="active-projects__controls">
          <NavButton className="active-projects__btn active-projects__btn_prev" />
          <div className="active-projects__pagination pagination"></div>
          <NavButton
            className="active-projects__btn active-projects__btn_next"
            variant="next"
          />
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default ActiveProjects;
