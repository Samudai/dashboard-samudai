import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import Block from '@components/Block/Block'; 
import ContributorProfilesSlide from './ContributorProfilesSlide';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import { $get } from '@/http/$axios';
import './ContributorProfiles.scss';

const ContributorProfiles = (props = {}) => {
  const [data, setData] = useState([]);
  const [swiper, setSwiper] = useState(null);
  const settings = {
    loop: true,
    slidesPerView: 4,
    allowTouchMove: false,
    onInit: setSwiper,
  };

  const onClickNextBtn = () => {
    if (!swiper) return;
    swiper.slideNext();
  };

  const fetchProfiles = async () => {
    const { data } = await $get('./mockup/contributor-profiles.json');
    setData(data);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <Block {...props} className="cb-profiles">
      <Block.Header>
        <Block.Title>Profiles of Top Contributors</Block.Title>
      </Block.Header>
      <Block.Scrollable className="cb-profiles__slider">
        <Swiper className="cb-profiles__swiper" {...settings}>
          {data.map((item) => (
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
