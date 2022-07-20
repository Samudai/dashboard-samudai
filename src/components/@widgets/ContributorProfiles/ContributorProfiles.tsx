import { useEffect, useState } from 'react';
import axios from 'axios';
import { Navigation } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import Block from 'components/Block/Block';
import NavButton from 'ui/NavButton/NavButton';
import ContributorProfilesSlide from './ContributorProfilesSlide';
import './ContributorProfiles.scss';

const ContributorProfiles: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const settings: SwiperProps = {
    loop: true,
    slidesPerView: 4,
    allowTouchMove: false,
    modules: [Navigation],
    navigation: {
      prevEl: ".cb-profiles__controls_prev",
      nextEl: ".cb-profiles__controls_next"
    }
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
        <div className="cb-profiles__controls">
          <NavButton className="cb-profiles__controls_prev" />
          <NavButton className="cb-profiles__controls_next" type="next" />
        </div>
      </Block.Header>
      <Block.Scrollable className="cb-profiles__slider">
        <Swiper className="cb-profiles__swiper" {...settings}>
          {data.map((item) => (
            <SwiperSlide className="cb-profiles__swiper-slide" key={item.idx}>
              <ContributorProfilesSlide {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Block.Scrollable>
    </Block>
  );
};

export default ContributorProfiles;
