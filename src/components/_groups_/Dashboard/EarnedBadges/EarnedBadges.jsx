import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import EarnedBadgesSVG from '@ui/SVG/groups/EarnedBadgesSVG';
import { $get } from '@/http/$axios';
import './EarnedBadges.scss';

const EarnedBadges = (props) => {
  const [data, setData] = useState([]);

  const fetchBadges = async () => {
    const { data } = await $get('./mockup/earned-badges.json');
    setData(data);
  };

  useEffect(() => {
    fetchBadges();
  }, []);

  return (
    <Block className="earned-badges">
      <Block.Header>
        <Block.Title>Earned Badges</Block.Title>
      </Block.Header>
      <Block.Scrollable className="earned-badges__content">
        <ul className="earned-badges__list">
          {data.map((item) => (
            <li className="earned-badges__item" key={item.icon}>
              <EarnedBadgesSVG icon={item.icon} />
              <p className="earned-badges__value">{item.value}</p>
            </li>
          ))}
        </ul>
      </Block.Scrollable>
    </Block>
  );
};

export default EarnedBadges;
