import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import Block from '@components/Block/Block';
import ActiveProjectsCard from './ActiveProjectsCard';
import ActiveProjectsInfo from './ActiveProjectsInfo';
import cards from './cards';
import './ActiveProjects.scss';

const ActiveProjects = (props) => {
  const { projects } = useSelector(getUserState);

  const swiperSettings = {
    slidesPerView: 1,
    modules: [Pagination, Navigation],
    allowTouchMove: false,
    pagination: {
      clickable: true,
      el: '.active-projects__pagination',
      bulletElement: "button",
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
          <ArrowLeft />
        </button>
      </Block.Header>
      <Block.Scrollable className="active-projects__scrollable">
        <Swiper className="active-projects__swiper" {...swiperSettings}>
          {projects.map((project, id) => (
            <SwiperSlide className="active-projects__slide" key={project.name}>
              <div className="active-projects__slide-content">
                <ActiveProjectsCard card={cards[id % cards.length]} {...project} />
                <ActiveProjectsInfo {...project} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="active-projects__controls">
          <button className="active-projects__btn active-projects__btn_prev">
            <ArrowLeft />
          </button>
          <div className="active-projects__pagination pagination"></div>
          <button className="active-projects__btn active-projects__btn_next">
            <ArrowLeft />
          </button>
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default ActiveProjects;
