import * as Socials from 'UI/SVG/socials';
import Input from 'ui/@form/Input/Input';
import { FormDataLinksType } from './EditProfile';
import styles from '../styles/PorfolioLinks.module.scss';

interface PorfolioLinksProps {
  links: FormDataLinksType;
  onChange: (
    name: keyof FormDataLinksType
  ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
}

type OrderType = {
  name: keyof FormDataLinksType;
  icon: JSX.Element;
};

const order: OrderType[] = [
  {
    name: 'twitter',
    icon: <Socials.Twitter />,
  },
  {
    name: 'behance',
    icon: <Socials.Behance />,
  },
  {
    name: 'dribbble',
    icon: <Socials.Dribbble />,
  },
  {
    name: 'mirror',
    icon: <Socials.Mirror />,
  },
];

const PorfolioLinks: React.FC<PorfolioLinksProps> = ({ links, onChange }) => {
  return (
    <div className={styles.root}>
      <h3 className={styles.title}>Portfolio Links</h3>
      <ul className={styles.list}>
        {order.map((item) => (
          <li className={styles.listItem} key={item.name}>
            <div className={styles.icon}>{item.icon}</div>
            <Input
              value={links[item.name]}
              onChange={onChange(item.name)}
              placeholder={item.name}
              className={styles.input}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PorfolioLinks;
