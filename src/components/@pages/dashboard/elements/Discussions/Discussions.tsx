import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Discussion, DiscussionResponse } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import routes from 'root/router/routes';
import { selectActiveDao } from 'store/features/common/slice';
import { useLazyGetDiscussionsQuery } from 'store/services/Discussion/discussion';
import { DiscussionData } from 'store/services/Discussion/model';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import DiscussionsItem from './DiscussionsItem';
import DiscussionsSkeleton from './DiscussionsSkeleton';
import '../../styles/Discussions.scss';

const Discussions: React.FC = () => {
  const activeDao = useTypedSelector(selectActiveDao);
  const [discussions] = useLazyGetDiscussionsQuery();
  const { daoid } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<DiscussionResponse[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    try {
      const response = await discussions(daoid! + '?empty=true',true).unwrap();
      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  });

  const handleLink = () => {
    navigate('/' + daoid + routes.dicussions);
  };

  useEffect(() => {
    fetchData();
  }, [daoid]);

  // console.log('setData:', data);
  return (
    <Block className="dao-discussions">
      <Block.Header>
        <Block.Title>Discussions</Block.Title>
        <Block.Link onClick={handleLink} />
      </Block.Header>
      <Block.Scrollable className="dao-discussions__content">
        <Skeleton
          className="dao-discussions__list"
          component="ul"
          loading={loading}
          skeleton={<DiscussionsSkeleton />}
        >
          {data.length > 0 &&
            (data || [])?.map((item) => (
              <DiscussionsItem {...item} key={item.discussion_id} />
            ))}
          {data.length === 0 && (
            <div
              style={{
                color: '#fdc087',
                margin: '20px 0',
                padding: '90px 0',
                textAlign: 'center',
              }}
            >
              <p className="dao-discussions__empty">No discussions yet</p>
            </div>
          )}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Discussions;
