import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import clsx from 'clsx';
import Button from 'ui/@buttons/Button/Button';
import nftData from './data';
import styles from './UseOpensea.module.scss';

interface UseOpenseaProps {}

const UseOpensea: React.FC<UseOpenseaProps> = (props) => {
  return (
    <Popup className={styles.root}>
      <PopupTitle icon="/img/socials/opensea.svg" title="Use NFT OpenSea" />
      <div className={styles.nfts}>
        <ul className={clsx(styles.nftsList, 'orange-scrollbar')}>
          {nftData.map((nft) => (
            <li className={styles.nftsItem} key={nft.id} data-active={nft.id === 8}>
              <div className={styles.nftsWrapper}>
                <div className={styles.nftsImg}>
                  <img src={nft.img} alt="nft" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Button color="orange" className={styles.useBtn}>
        <span>Use</span>
      </Button>
    </Popup>
  );
};

export default UseOpensea;
