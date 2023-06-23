import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import AddTweetPopup from './popups/AddTweetPopup';
import ConnectTwitterPopup from './popups/ConnectTwitterPopup';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { selectAccess, selectAccessList, selectActiveDao } from 'store/features/common/slice';
import { useGetTweetQuery, useLazyGetTweetQuery } from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import BlockTwitterItem from './TwitterItem';
import TwitterPreview from './TwitterPreview';
import BlockTwitterSkeleton from './TwitterSkeleton';
import styles from './styles/Twitter.module.scss';
import Button from 'ui/@buttons/Button/Button';

const Twitter: React.FC = () => {
    const connectTwitterPopup = usePopup();
    const addTweetPopup = usePopup();
    const [getTweet] = useLazyGetTweetQuery();
    const { daoid } = useParams();
    const activeDAO = useTypedSelector(selectActiveDao);
    // const { data: tweetData } = useGetTweetQuery(activeDAO);
    const [data, setData] = useState<any[]>([]);
    const [fetchData, loading] = useRequest(async function () {
        const res = await getTweet(daoid!, true).unwrap();
        setData(res?.data?.data || []);
    });

    const media = { '< 400': 'small' };
    const access =
        useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, [daoid]);

    return (
        <Block media={media} className={styles.root} data-analytics-parent="twitter_widget">
            {data.length > 0 && false && (
                <Block.Header>
                    <Block.Title>
                        Twitter{' '}
                        <span
                            style={{ color: 'lightblue', fontSize: '0.5em', cursor: 'pointer' }}
                            onClick={addTweetPopup.open}
                        >
                            Add Tweet
                        </span>
                    </Block.Title>
                </Block.Header>
            )}
            <Block.Scrollable>
                <Skeleton
                    className={styles.skeleton}
                    loading={loading}
                    skeleton={<BlockTwitterSkeleton />}
                >
                    {data.length > 0 ? (
                        <ul className={styles.list}>
                            {data.length > 0 && data?.slice(0, 2).map(BlockTwitterItem)}
                        </ul>
                    ) : (
                        <div className={styles.empty}>
                            <img 
                                className={styles.empty_img} 
                                src="/img/twitter.svg" 
                                alt="twitter" 
                            />

                            <p className={styles.empty_text}>
                                Your Twitter Activity will appear here, connect Twitter now!
                            </p>

                            {access && (
                                <Button 
                                    className={styles.empty_connectBtn}
                                    color="orange-outlined"
                                    onClick={() => navigate(`/${daoid}/settings/dao/profile`)}
                                >
                                    <span>Connect Twitter</span>
                                </Button>
                            )}

                            <div className={styles.empty_item}>
                                <span className={styles.empty_bigBlock} />
                                <span className={styles.empty_bigBlock} />
                                <span className={styles.empty_textBlock} />

                                <div className={styles.empty_row}>
                                    <span className={styles.empty_soc} />
                                    <span className={styles.empty_soc} />
                                    <span className={styles.empty_soc} />
                                </div>
                            </div>
                        </div>
                        // <div className={styles.preview}>
                        //     <h2 className={styles.previewTitle}>Twitter</h2>
                        //     {access && (
                        //         <button
                        //             className={styles.previewConnectBtn}
                        //             onClick={() =>
                        //                 navigate(`/${activeDAO}/settings/dao/integrations`)
                        //             }
                        //         >
                        //             <span>Add Twitter</span>
                        //         </button>
                        //     )}
                        //     <TwitterPreview className={styles.previewPreview} />
                        // </div>
                    )}
                </Skeleton>
            </Block.Scrollable>
            <PopupBox active={addTweetPopup.active} onClose={addTweetPopup.close}>
                <AddTweetPopup onClose={addTweetPopup.close} />
            </PopupBox>
            <PopupBox active={connectTwitterPopup.active} onClose={connectTwitterPopup.close}>
                <ConnectTwitterPopup onClose={connectTwitterPopup.close} />
            </PopupBox>
        </Block>
    );
};

export default Twitter;
