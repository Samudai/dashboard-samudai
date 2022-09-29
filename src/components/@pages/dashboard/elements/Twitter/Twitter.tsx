import { useEffect, useState } from 'react';
import axios from 'axios';
import { selectActiveDao } from 'store/features/common/slice';
import { useGetTweetQuery } from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import AddTweetPopup from './AddTweetPopup';
import BlockTwitterItem from './TwitterItem';
import BlockTwitterSkeleton from './TwitterSkeleton';
import '../../styles/Twitter.scss';

const Twitter: React.FC = () => {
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
  }, [tweetData]);

  return (
    <Block media={media} className="block-twitter">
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
      <Block.Scrollable>
        <Skeleton
          className="block-twitter__list"
          component="ul"
          loading={loading}
          skeleton={<BlockTwitterSkeleton />}
        >
          {data?.map(BlockTwitterItem)}
        </Skeleton>
      </Block.Scrollable>
      <PopupBox active={addTweetPopup.active} onClose={addTweetPopup.close}>
        <AddTweetPopup onClose={addTweetPopup.close} />
      </PopupBox>
    </Block>
  );
};

export default Twitter;
