import { useEffect, useState } from 'react';
import ContributorProfilesSkeleton from './partials/ContributorProfilesSkeleton';
import axios from 'axios';
import { Navigation } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import useRequest from 'hooks/useRequest';
import NavButton from 'ui/NavButton/NavButton';
import ContributorProfilesSlide from './ContributorProfilesSlide';
import './ContributorProfiles.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const ContributorProfiles: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const settings: SwiperProps = {
    loop: true,
    slidesPerView: 4,
    allowTouchMove: false,
    modules: [Navigation],
    navigation: {
      prevEl: '.cb-profiles__controls_prev',
      nextEl: '.cb-profiles__controls_next',
    },
  };
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any[]>(
      '/mockup/contributor-profiles.json'
    );
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="cb-profiles">
      <Block.Header>
        <Block.Title>Profiles of Top Contributors</Block.Title>
        <div className="cb-profiles__controls">
          <NavButton
            className="cb-profiles__controls_prev"
            disabled={loading}
          />
          <NavButton
            className="cb-profiles__controls_next"
            disabled={loading}
            variant="next"
          />
        </div>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="cb-profiles__slider"
          loading={loading}
          skeleton={<ContributorProfilesSkeleton />}
        >
          <Swiper className="cb-profiles__swiper" {...settings}>
            {data.map((item) => (
              <SwiperSlide className="cb-profiles__swiper-slide" key={item.idx}>
                <ContributorProfilesSlide {...item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default ContributorProfiles;
