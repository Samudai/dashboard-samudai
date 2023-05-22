import React, { useState } from 'react';
import { useObjectState } from 'hooks/use-object-state';
import {
    SurveyModal,
    OnboardingStarsAs,
    OnboardingStartas,
} from 'components/@pages/new-onboarding';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Sprite from 'components/sprite';
import Input from 'ui/@form/Input/Input';
import css from './onboarding.module.scss';

interface Inputs {
    name: string;
    startAs: OnboardingStarsAs | null;
}

const Onboarding = () => {
    const [tab, setTab] = useState<'introduce' | 'discord'>('introduce');

    const [state, setState] = useObjectState<Inputs>({
        name: '',
        startAs: null,
    });

    const changeStartAs = (startAs: OnboardingStarsAs) => {
        setState({ startAs });
        setTab('discord');
    };

    return (
        <div className={css.root}>
            <div className={css.wrapper}>
                <div className={css.logos}>
                    <img src="/img/graphic.png" alt="logo" />
                </div>

                <a className={css.home_link} href="/" target="_blank">
                    <img src={require('images/logo.png')} alt="logo" />

                    <Sprite url="/img/sprite.svg#samudai" />
                </a>

                <div className={css.content}>
                    <h1 className={css.title}>
                        {tab === 'introduce' ? 'INTRODUCE YOURSELF' : 'CONNECT DISCORD'}
                    </h1>

                    {tab === 'introduce' && (
                        <div className={css.form}>
                            My name is{' '}
                            <Input
                                className={css.form_name}
                                value={state.name}
                                onChange={(ev) => setState({ name: ev.target.value })}
                                placeholder="enter your name"
                            />
                            , I want to get onboarded as a
                            <OnboardingStartas
                                value={state.startAs}
                                onChange={(startAs) => changeStartAs(startAs)}
                            />
                            .
                        </div>
                    )}

                    {tab === 'discord' && (
                        <>
                            <p className={css.text}>Get your DAO onboarded to Samudai.</p>

                            <div className={css.controls}>
                                <button className={css.controls_discordBtn}>
                                    <Sprite url="/img/sprite.svg#inline-discord" />
                                    <span>Connect Discord</span>
                                </button>

                                <button className={css.controls_tryBtn}>
                                    <span>I want to try</span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* <PopupBox 
                active 
                onClose={() => {}} 
                children={<SurveyModal />} 
            /> */}
        </div>
    );
};

export default Onboarding;
