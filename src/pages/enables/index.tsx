import { Marquee } from 'components/marquee-highlight';
import React from 'react';
import { OnboardingLayout } from 'root/layouts/onboarding-layout';
import css from './enables.module.scss';

const Enables: React.FC = () => {
    return (
        <OnboardingLayout progress={59}>
            <div className={css.content}>
                <div className={css.left}>
                    <img 
                        className={css.logo}
                        src={require('assets/images/logo.png')} 
                        alt="" 
                    />

                    <h2 className={css.title}>
                        <strong>Samudai</strong> enables you to
                    </h2>
                </div>

                <div className={css.right}>
                    <Marquee 
                        duration={1}
                        words={[
                            "Manage Token Gating",
                            "Manage Bounties",
                            "Manage Community Analytics",
                            "Set Up Payouts",
                            "Interact with DAOs",
                        ]}
                    />
                </div>
            </div>
        </OnboardingLayout>
    );
}

export default Enables;