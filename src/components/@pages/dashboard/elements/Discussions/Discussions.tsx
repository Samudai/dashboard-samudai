import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DiscussionsSkeleton from './DiscussionsSkeleton';
import axios from 'axios';
import routes from 'root/router/routes';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import DiscussionsItem from './DiscussionsItem';
import '../../styles/Discussions.scss';

const Discussions: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any[]>('/mockup/discussions.json');
    setData(data);
  });

  const handleLink = () => {
    navigate(routes.dicussions);
  };

  useEffect(() => {
    fetchData();
  }, []);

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
          {data.map((item) => (
            <DiscussionsItem {...item} key={item.room} />
          ))}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Discussions;
