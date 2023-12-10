import React, { useEffect, useState } from 'react';
//import { Visibility } from '@samudai_xyz/gateway-consumer-types';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import styles from './styles/ConnectSnapshot.module.scss';
import { dropdown } from 'pages/onboarding';
import ReactSelect, { components } from 'react-select';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { selectStyles } from 'root/constants/selectStyles';
import {
    selectDiscord,
    changeSlectedDiscord,
    changeDiscordData,
} from 'store/features/Onboarding/slice';
import axios from 'axios';
import { getMemberId } from 'utils/utils';

interface ConnectDiscordBotProps {}

const ConnectDiscordBot: React.FC<ConnectDiscordBotProps> = () => {
    const [discordSelected, setDiscordSelected] = useState<dropdown>({} as dropdown);
    const [btnLoading, setBtnLoading] = useState(false);

    const dispatch = useTypedDispatch();
    let discordData = useTypedSelector(selectDiscord) || [];

    if (discordData?.guildsInfo?.length === 0 && localStorage.getItem('discordGuilds')) {
        discordData = JSON.parse(localStorage.getItem('discordGuilds')!);
    }

    const handleBotAdd = async () => {
        // connect discord bot call
    };

    useEffect(() => {
        const fun = async () => {
            axios
                .get(`${process.env.REACT_APP_GATEWAY}api/discord/get/guilds/${getMemberId()}`)
                .then((res) => {
                    console.log(res?.data?.data);
                    localStorage.setItem('discordGuilds', JSON.stringify(res?.data?.data));
                    dispatch(changeDiscordData({ discord: res?.data?.data }));
                })
                .catch((err) => {
                    console.log(err);
                });
        };
        fun();
    }, []);

    return (
        <React.Fragment>
            <PopupTitle icon="/img/discord-connect.png" title="Connect to Discord Server" />
            <ReactSelect
                value={discordSelected}
                classNamePrefix="rs"
                isSearchable={false}
                options={discordData.guildsInfo}
                onChange={(e: any) => {
                    dispatch(
                        changeSlectedDiscord({
                            selectedDiscord: discordData.memberGuilds[e?.value],
                        })
                    );
                    setDiscordSelected(e);
                }}
                styles={{
                    ...selectStyles,
                    valueContainer: (base, state) => ({
                        ...base,
                        ...selectStyles.valueContainer?.(base, state),
                        marginRight: 'auto',
                        paddingLeft: 8,
                        minWidth: '350px',
                    }),
                }}
                formatOptionLabel={({ value, label }) => (
                    <p style={{ color: 'white' }} className={styles.selectValue}>
                        {label}
                    </p>
                )}
                components={{
                    Control: ({ children, ...props }) => (
                        <components.Control {...props}>{children}</components.Control>
                    ),
                }}
                className={styles.input}
            />
            <Button
                isLoading={btnLoading}
                color="green"
                className={styles.doneBtn}
                onClick={handleBotAdd}
                data-analytics-click="done_button"
            >
                <span>Done</span>
            </Button>
        </React.Fragment>
    );
};

export default ConnectDiscordBot;
