import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import cbData from '@/mockup/contributors/data';
import Block from '@components/Block/Block';
import './ContributorProfiles.scss';
import ContributorProfilesSlide from './ContributorProfilesSlide';
import ArrowLeft from '@ui/SVG/ArrowLeft';

const ContributorProfiles = ({}) => {
  const [swiper, setSwiper] = useState(null);
  const settings = {
    loop: true,
    slidesPerView: 4,
    allowTouchMove: false,
    onInit: setSwiper,
  };

  const onClickNextBtn = () => {
    if(!swiper) return;
    swiper.slideNext();
  }

  return (
    <Block className="cb-profiles">
      <Block.Header>
        <Block.Title>Profiles of Top Contributors</Block.Title>
        <Block.Detail />
      </Block.Header>
      <Block.Scrollable className="cb-profiles__slider">
        <Swiper className="cb-profiles__swiper" {...settings}>
          {cbData.map((item) => (
            <SwiperSlide className="cb-profiles__swiper-slide" key={item.idx}>
              <ContributorProfilesSlide {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="cb-profiles__swiper-next" onClick={onClickNextBtn}>
          <ArrowLeft />
        </button>
      </Block.Scrollable>
    </Block>
  );
};

export default ContributorProfiles;
