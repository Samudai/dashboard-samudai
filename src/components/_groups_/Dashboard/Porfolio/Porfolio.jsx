import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import iconTypes from './icons';
import Block from '@components/Block/Block';
import './Porfolio.scss';

const Porfolio = (props) => {
  const {
    data: { socials },
  } = useSelector(getUserState);

  return (
    <Block className="dashboard-portfolio">
      <Block.Header>
        <Block.Title>Porfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable className="dashboard-portfolio__content">
        <ul className="dashboard-portfolio__list">
          {Object.entries(socials).map(([type, link]) => {
            const Icon = iconTypes[type];
            return Icon ? (
              <li className="dashboard-portfolio__item" key={type}>
                <a href={link} className={`icon-${type}`} target="_blank" rel="noreferrer">
                  <Icon />
                </a>
              </li>
            ) : null;
          })}
        </ul>
      </Block.Scrollable>
    </Block>
  );
};

export default Porfolio;
