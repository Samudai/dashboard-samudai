import { useEffect, useState } from 'react';
import AddTweetPopup from './popups/AddTweetPopup';
import ConnectTwitterPopup from './popups/ConnectTwitterPopup';
import axios from 'axios';
import { selectActiveDao } from 'store/features/common/slice';
import { useGetTweetQuery } from 'store/services/Dashboard/dashboard';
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

const Twitter: React.FC = () => {
  const connectTwitterPopup = usePopup();
  const addTweetPopup = usePopup();
  const activeDAO = useTypedSelector(selectActiveDao);
  const { data: tweetData } = useGetTweetQuery(activeDAO);
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    setData([tweetData.data]);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
  }, [tweetData, activeDAO]);

  return (
    <Block media={media} className={styles.root}>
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
          {data.length > 0 && false ? (
            <ul className={styles.list}>{data?.map(BlockTwitterItem)}</ul>
          ) : (
            <div className={styles.preview}>
              <h2 className={styles.previewTitle}>Twitter</h2>
              <button
                className={styles.previewConnectBtn}
                onClick={connectTwitterPopup.open}
              >
                <span>Connect Twitter</span>
              </button>
              <TwitterPreview className={styles.previewPreview} />
            </div>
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
