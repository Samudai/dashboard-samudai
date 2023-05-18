import React from 'react';
import { Stars } from 'ui/stars';
import css from './dao-reviews-item.module.scss';

interface DaoReviewsItemProps {

}

export const DaoReviewsItem: React.FC<DaoReviewsItemProps> = (props) => {
    return (
        <div className={css.review}>
            <div className={css.img}>
                <img 
                    src="/img/icons/user-4.png" 
                    alt="user" 
                    className="img-cover" 
                />
            </div>

            <div className={css.content}>
                <h5 className={css.name}>Alena Williams</h5>
                
                <Stars 
                    rate={3.3} 
                    className={css.stars}
                    colorActive="#FDC087"
                />

                <p className={css.text}>
                    I live in any area that drives experience — whether it’s 
                    initial exploration, critically refining ...
                </p> 
            </div>
        </div>
    );
}