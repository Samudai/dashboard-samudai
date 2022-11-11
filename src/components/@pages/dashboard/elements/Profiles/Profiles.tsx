import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import SwiperCore, { Navigation } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import { useLazySearchMemberByDaoQuery } from 'store/services/Search/Search';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import ProfilesItem from './ProfilesItem';
import ContributorProfilesSkeleton from './ProfilesSkeleton';
import '../../styles/Profiles.scss';

const Profiles: React.FC = () => {
  const [swiper, setSwiper] = useState<SwiperCore | null>(null);
  const [data, setData] = useState<any[]>([]);
  const { daoid } = useParams();
  const [getDiscoveryMember] = useLazySearchMemberByDaoQuery();
  const settings: SwiperProps = {
    // loop: true,
    slidesPerView: 4,
    allowTouchMove: false,
    modules: [Navigation],
    navigation: {
      prevEl: '.cb-profiles__controls_prev',
      nextEl: '.cb-profiles__controls_next',
    },
    onInit: setSwiper
  };

  const [fetchData, loading] = useRequest(async function () {
    const res = await getDiscoveryMember({ daoId: daoid!, value: '' }).unwrap();
    setData(res.data || []);
  });

  useEffect(() => {
    fetchData();
  }, [daoid]);

  useEffect(() => {
    swiper?.update();
  }, [data]);

  return (
    <Block className="cb-profiles">
      <Block.Header>
        <Block.Title>Contributor Profiles</Block.Title>
        <div className="cb-profiles__controls">
          <NavButton className="cb-profiles__controls_prev" disabled={loading} />
          <NavButton
            className="cb-profiles__controls_next"
            disabled={loading}
            variant="next"
          />
        </div>
      </Block.Header>
      <Block.Scrollable>
        {/* <Skeleton
          className="cb-profiles__slider"
          loading={loading}
          skeleton={<ContributorProfilesSkeleton />}
        > */}
        <div style={{ marginTop: '20px' }}>
          <Swiper className="cb-profiles__swiper" {...settings} loop={data?.length > 4}>
            {data?.slice(0, 7)?.map((item) => (
              <SwiperSlide className="cb-profiles__swiper-slide" key={item?.member_id}>
                <ProfilesItem {...item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        {/* </Skeleton> */}
      </Block.Scrollable>
    </Block>
  );
};

export default Profiles;
