import React from 'react';
import clsx from 'clsx';
import Header from 'components/Header/Header';
import RewardsConfig from 'components/rewards-config/rewards-config';
import RewardsMain from 'components/rewards-main/rewards-main';
import styles from 'styles/pages/rewards.module.scss';

interface RewardsProps {}

enum RewardsPages {
  MAIN,
  CONFIG,
}

const Rewards: React.FC<RewardsProps> = (props) => {
  const [page, setPage] = React.useState(RewardsPages.MAIN);

  return (
    <div className={styles.rewards}>
      <Header hello />
      {page === RewardsPages.MAIN && (
        <RewardsMain changePage={() => setPage(RewardsPages.CONFIG)} />
      )}
      {page === RewardsPages.CONFIG && (
        <RewardsConfig changePage={() => setPage(RewardsPages.MAIN)} />
      )}
    </div>
  );
};

export default Rewards;
