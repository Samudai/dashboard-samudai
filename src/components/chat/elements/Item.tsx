import clsx from 'clsx';
import dayjs from 'dayjs';
import VerifyIcon from 'ui/SVG/VerifyIcon';
import styles from '../styles/Item.module.scss';

type ItemBaseProps = {
  hideMessage?: boolean;
  active?: boolean;
};

type PersonProps = {
  type: 'person';
  data: {
    id: string;
    link: string;
    name: string;
    verified: boolean;
    img: string;
    time: number;
    messages: number;
  };
};

type ClanProps = {
  type: 'clan';
  data: {
    id: string;
    name: string;
    img: string;
    time: number;
    messages: number;
  };
};

type ItemProps = React.LiHTMLAttributes<HTMLLIElement> &
  ItemBaseProps &
  (ClanProps | PersonProps);

const Item: React.FC<ItemProps> = ({
  type,
  data,
  children,
  className,
  hideMessage,
  active,
  ...props
}) => {
  return (
    <li {...props} className={clsx(styles.root, className, active && styles.rootActive)}>
      <div className={styles.left}>
        <div className={styles.img}>
          <img src={data.img} alt="img" className="img-cover" />
        </div>
        {type === 'person' && (
          <div className={styles.content}>
            <h4 className={styles.contentTitle}>
              <span>{data.name}</span>
              {data.verified && <VerifyIcon />}
            </h4>
            {<p className={styles.contentLink}>@{data.link}</p>}
          </div>
        )}
        {type === 'clan' && (
          <div className={styles.content}>
            <h4 className={styles.contentTitle}>
              <span>{data.name}</span>
            </h4>
          </div>
        )}
      </div>
      <div className={styles.right}>
        {!hideMessage && (
          <p className={styles.messages}>{data.messages > 99 ? '99+' : data.messages}</p>
        )}
        <p className={styles.time}>{dayjs(data.time).format('HH:mm')}</p>
      </div>
    </li>
  );
};

export default Item;
