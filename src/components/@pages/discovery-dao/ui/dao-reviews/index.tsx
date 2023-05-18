import { Skeleton } from 'components/new-skeleton';
import Sprite from 'components/sprite';
import useLoading from 'hooks/use-loading';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import { Stars } from 'ui/stars';
import { DaoReviewsItem } from '../dao-reviews-item';
import { DaoBlockSkeleton } from '../dao-skeleton';
import css from './dao-reviews.module.scss';

interface DaoReviewsProps {

}

export const DaoReviews: React.FC<DaoReviewsProps> = (props) => {
    const loading = useLoading(3000);

    if(loading) {
        return (
            <>
                <Skeleton 
                    styles={{
                        maxWidth: 155,
                        height: 33,
                        borderRadius: 5,
                        marginBottom: 16,  
                    }}
                />

                <DaoBlockSkeleton />
            </>
        )
    }

    return (
        <div className={css.reviews}>
            
            <div className={css.head}>
                <h3 className={css.head_title}>Reviews</h3>
                <button className={css.head_link}>
                    <Sprite url="/img/sprite.svg#arrow-send" />
                </button>
            </div>

            <div className={css.content}>
                {false && (
                    <div className={css.empty}>

                        <div className={css.empty_left}>
                            <div className={css.empty_rating}>
                                <span>4.2</span>
                            </div>

                            <Stars 
                                className={css.empty_stars} 
                                rate={3}
                                size={17}
                                colorActive="#1F2123"
                                colorDefault="#2B2E31"
                            />
                        </div>

                        <div className={css.empty_right}>
                            <p className={css.empty_text}>
                                Let’s perform some
                                high quality bounties
                                for reviews.
                            </p>

                            <Button className={css.empty_btn} color="orange-outlined">
                                <span>Look for Projects</span>
                            </Button>
                        </div>

                    </div>
                )}
                {true && (
                    <>
                        <div className={css.data}>
                            <h5 className={css.data_title}>Overall rating:</h5>
                            <p className={css.data_rating}>4.2</p>
                            <Stars className={css.data_stars} rate={4.2} />
                            <p className={css.data_votes}>105 Votes</p>
                        </div>

                        <ul className={css.list}>
                            {[1,2].map((item) => (
                                <li className={css.list_item} key={item}>
                                    <DaoReviewsItem />
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );
}