import { useEffect, useState } from 'react';
import axios from 'axios';
import SwiperCore from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import Block from 'components/Block/Block';
import NavButton from 'ui/NavButton/NavButton';
import ContributorProfilesSlide from './ContributorProfilesSlide';
import './ContributorProfiles.scss';

const ContributorProfiles: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [swiper, setSwiper] = useState<SwiperCore | null>(null);
  const settings: SwiperProps = {
    loop: true,
    slidesPerView: 4,
    allowTouchMove: false,
    onInit: (swiper) => {
      setSwiper(swiper);
    },
  };

  const onClickNextBtn = () => {
    if (!swiper) return;
    swiper.slideNext();
  };

  const fetchProfiles = async () => {
    const { data } = await axios.get<any[]>(
      '/mockup/contributor-profiles.json'
    );
    setData(data);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <Block className="cb-profiles">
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
        <NavButton
          type="next"
          className="cb-profiles__swiper-next"
          onClick={onClickNextBtn}
        />
      </Block.Scrollable>
    </Block>
  );
};

export default ContributorProfiles;
