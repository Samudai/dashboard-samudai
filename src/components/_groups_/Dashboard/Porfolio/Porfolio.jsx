import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import { socialIcons } from '@ui/SVG/socials';
import Block from '@components/Block/Block';
import './Porfolio.scss';

const Porfolio = (props) => {
  const { data: user } = useSelector(getUserState);

  return (
    <Block className="dashboard-portfolio">
      <Block.Header>
        <Block.Title>Porfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable className="dashboard-portfolio__content">
        <ul className="dashboard-portfolio__list">
          {Object.entries(user.socials).map(([type, link]) => {
            let Icon = socialIcons[type];
            return (
              <li className="dashboard-portfolio__item" key={type}>
                <a href={link} className={`icon-${type}`} target="_blank" rel="noreferrer">
                  <Icon />
                </a>
              </li>
            );
          })}
        </ul>
      </Block.Scrollable>
    </Block>
  );
};

export default Porfolio;
