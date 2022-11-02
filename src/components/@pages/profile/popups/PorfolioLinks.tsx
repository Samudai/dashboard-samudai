import * as Socials from 'UI/SVG/socials';
import clsx from 'clsx';
import PorfolioLinksItem from './PorfolioLinksItem';
import styles from '../styles/PorfolioLinks.module.scss';

interface PorfolioLinksProps {
  className?: string;
  links: FormDataLinksType;
  filledLinks?: FormDataLinksType;
  onChange: (name: keyof FormDataLinksType) => (value: string) => void;
}

export type FormDataLinkFilledType = {
  [T in keyof FormDataLinksType]?: boolean;
};

export interface FormDataLinksType {
  twitter: string;
  behance: string;
  dribbble: string;
  mirror: string;
  fiverr?: string;
  linkedIn?: string;
  github?: string;
}

type OrderType = {
  name: keyof FormDataLinksType;
  icon: JSX.Element;
};
type OrderType2 = Record<
  keyof FormDataLinksType,
  {
    icon: JSX.Element;
  }
>;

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
  {
    name: 'fiverr',
    icon: <Socials.Fiverr />,
  },
  {
    name: 'linkedIn',
    icon: <Socials.LinkedIn />,
  },
  {
    name: 'github',
    icon: <Socials.Github2 />,
  },
];

const order2: OrderType2 = {
  behance: {
    icon: <Socials.Behance />,
  },
  twitter: {
    icon: <Socials.Twitter />,
  },
  dribbble: {
    icon: <Socials.Dribbble />,
  },
  fiverr: {
    icon: <Socials.Fiverr />,
  },
  github: {
    icon: <Socials.Github2 />,
  },
  linkedIn: {
    icon: <Socials.LinkedIn />,
  },
  mirror: {
    icon: <Socials.Mirror />,
  },
};

const PorfolioLinks: React.FC<PorfolioLinksProps> = ({
  className,
  links,
  filledLinks,
  onChange,
}) => {
  return (
    <div className={clsx(styles.root, className)}>
      <ul className={styles.list}>
        {Object.entries(links).map(([name, value]) => {
          let fieldName = name as keyof FormDataLinksType;

          return (
            <PorfolioLinksItem
              icon={order2?.[fieldName]?.icon}
              value={value}
              name={fieldName.toLowerCase()}
              onChange={onChange(fieldName)}
              initialValue={filledLinks?.[fieldName]}
              placeholder={name}
              key={name}
            />
          );
        })}
      </ul>
    </div>
  );
};

export default PorfolioLinks;
