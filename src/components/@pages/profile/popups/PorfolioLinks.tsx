import * as Socials from 'UI/SVG/socials';
import clsx from 'clsx';
import Input from 'ui/@form/Input/Input';
import { FormDataLinkFilledType, FormDataLinksType } from './EditProfile';
import PorfolioLinksItem from './PorfolioLinksItem';
import styles from '../styles/PorfolioLinks.module.scss';

interface PorfolioLinksProps {
  className?: string;
  links: FormDataLinksType;
  filledLinks?: FormDataLinksType;
  onChange: (name: keyof FormDataLinksType) => (value: string) => void;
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

const PorfolioLinks: React.FC<PorfolioLinksProps> = ({
  className,
  links,
  filledLinks,
  onChange,
}) => {
  return (
    <div className={clsx(styles.root, className)}>
      <ul className={styles.list}>
        {order.map((item) => (
          <PorfolioLinksItem
            icon={item.icon}
            value={links[item.name]}
            onChange={onChange(item.name)}
            initialValue={filledLinks?.[item.name]}
            placeholder={item.name}
            key={item.name}
          />
        ))}
      </ul>
    </div>
  );
};

export default PorfolioLinks;
