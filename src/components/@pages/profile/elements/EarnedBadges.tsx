import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from 'components/Block/Block';
import '../styles/EarnedBadges.scss';

const EarnedBadges: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  const fetchBadges = async () => {
    const { data } = await axios.get<any[]>('/mockup/earned-badges.json');
    setData(data);
  };

  useEffect(() => {
    // fetchBadges();
  }, []);

  return (
    <Block className="earned-badges">
      <Block.Header>
        <Block.Title>Earned Badges</Block.Title>
      </Block.Header>
      <Block.Scrollable className="earned-badges__content">
        {data.length > 0 ? (
          <ul className="earned-badges__list">
            {data.map((item) => (
              <li className="earned-badges__item" key={item.id}>
                <img src={item.icon} alt="icon" />
                <p className="earned-badges__value">{item.value}</p>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="earned-badges__list__empty">
            <p className="earned-badges__empty">No Badges on Samudai yet</p>
          </ul>
        )}
      </Block.Scrollable>
    </Block>
  );
};

export default EarnedBadges;
