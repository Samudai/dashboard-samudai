import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { SwiperOptions } from 'swiper';
import Button from 'ui/@buttons/Button/Button';
import css from './dao-collaborations.module.scss';
import Sprite from 'components/sprite';
import useLoading from 'hooks/use-loading';
import { Skeleton } from 'components/new-skeleton';
import { useNavigate } from 'react-router-dom';

interface DaoCollaborationsProps {

}

const items = [
    { name: 'Crust', picture: '/mockup/img/crust.png' },
    { name: 'HydraDX', picture: '/mockup/img/hydradx.png' },
    { name: 'Sakura', picture: '/mockup/img/sakura.png' },
    { name: 'Samudai', picture: '/mockup/img/samudai.png' },
    { name: 'Samudai 2', picture: '/mockup/img/samudai-2.png' },
    { name: 'Crust 2', picture: '/mockup/img/crust.png' },
    { name: 'Crust 3', picture: '/mockup/img/crust.png' },
]

export const DaoCollaborations: React.FC<DaoCollaborationsProps> = (props) => {
    const isEmpty = true;
    const loading = useLoading(3000);
    const [swiperCore, setSwiperCore] = useState<SwiperCore>();

    const navigate = useNavigate();

    const swiperOptions: SwiperOptions = {
        slidesPerView: 5,
        allowTouchMove: false,
    };

    if(loading) {
        return (
            <div className={css.clb}>
                <Skeleton 
                    styles={{
                        height: 92,
                        borderRadius: 16
                    }}
                />
            </div>
        )
    }

    return (
        <div className={css.clb}>
            <div className={css.head}>
                <h3 className={css.head_title}>Past Collaborations</h3>
                {!isEmpty && (
                    <div className={css.controls}>
                        <button 
                            className={css.controls_btn}
                            onClick={() => swiperCore?.slidePrev()}
                        >
                            <Sprite url="/img/sprite.svg#arrow-right"  style={{ transform: 'scaleX(-1)' }} />
                        </button>

                        <button 
                            className={css.controls_btn}
                            onClick={() => swiperCore?.slideNext()}
                        >
                            <Sprite url="/img/sprite.svg#arrow-right" />
                        </button>
                    </div>
                )}
            </div>

            <div className={css.content}>
                {isEmpty && (
                    <div className={css.empty}>
                        <img 
                            className={css.empty_img} 
                            src="/img/icons/handshake.svg"
                            alt="handshake"
                        />

                        <div className={css.empty_right}>
                            <p className={css.empty_text}>
                                No Collaborations yet.
                            </p>
                            <Button 
                                className={css.empty_btn}
                                color="orange-outlined"
                                onClick={() => navigate(`/discovery/dao`)}
                            >
                                <span>Explore DAOs</span>
                            </Button>
                        </div>
                    </div>
                )}

                {!isEmpty && (
                    <div className={css.collaborations}>
                        <Swiper 
                            {...swiperOptions} 
                            onInit={setSwiperCore} 
                            className={css.swiper}
                        >
                            {items.map((item) => (
                                <SwiperSlide className={css.swiper_slide} key={item.name}>
                                    <div className={css.item}>
                                        <div className={css.item_img}>
                                            <img 
                                                src={item.picture}
                                                alt="logo"
                                                className="img-cover"
                                            />
                                        </div>

                                        <p className={css.item_name}>{item.name}</p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                )}
            </div>
        </div>
    );
}