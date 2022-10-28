import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import * as Socials from 'UI/SVG/socials';
import { selectAccess } from 'store/features/common/slice';
import { useUpdateDaoSocialsMutation } from 'store/services/Dashboard/dashboard';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { toast } from 'utils/toast';
import styles from './DaoSocialsPopup.module.scss';

interface PorfolioLinksProps {
  links: any;
  onClose?: () => void;
  onChange: (
    name: keyof FormDataLinksType
  ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
}
interface FormDataLinksType {
  twitter: string;
  discord: string;
  mirror: string;
  website: string;
}

type OrderType = {
  name: string;
  icon: JSX.Element;
  id: number;
  value: string;
};

const order: OrderType[] = [
  {
    id: 1,
    value: '',
    name: 'twitter',
    icon: <Socials.Twitter />,
  },
  {
    id: 2,
    value: '',
    name: 'behance',
    icon: <Socials.Behance />,
  },
  {
    id: 3,
    value: '',
    name: 'dribble',
    icon: <Socials.Dribbble />,
  },
  {
    id: 4,
    value: '',
    name: 'mirror',
    icon: <Socials.Mirror />,
  },
  {
    id: 5,
    value: '',
    name: 'discord',
    icon: <Socials.DiscordDAOSocials />,
  },
];

const DaoSocialsPopup: React.FC<PorfolioLinksProps> = ({ links, onChange }) => {
  const [socials, setSocials] = useState(order);
  const { daoid } = useParams();
  const access: boolean =
    useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, id: number) => {
    const newSocials = socials.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          value: e.target.value,
        };
      }
      return item;
    });
    setSocials(newSocials);
  };
  const [updateSocial] = useUpdateDaoSocialsMutation();
  const handleSave = async () => {
    try {
      const payload = {
        daoSocial: socials.map((item) => {
          return {
            type: item.name,
            url: item.value,
            dao_id: daoid!,
          };
        }),
      };
      const res = await updateSocial(payload).unwrap();
    } catch (err: any) {
      toast('Failure', 5000, 'Save Failed', '');
    }
  };

  return (
    <Popup className={styles.popup}>
      <div className={styles.head}>
        <h2 className={styles.headTitle}>Socials</h2>
        {false && (
          <Button
            color="orange"
            onClick={() =>
              setSocials([
                ...socials,
                { name: 'Link', value: '', icon: <></>, id: socials.length + 1 },
              ])
            }
          >
            <span>Add Social</span>
          </Button>
        )}
      </div>
      <ul className={styles.list}>
        {socials.map((item: any) => (
          <li className={styles.listItem} key={item.name}>
            <div className={styles.icon}>{item?.icon || ''}</div>
            <Input
              value={item.value}
              onChange={(e) => handleChange(e, item.id)}
              placeholder={item.name}
              className={styles.input}
            />
          </li>
        ))}
      </ul>
      <div style={{ marginTop: '35px', display: 'flex', flexDirection: 'row-reverse' }}>
        <Button onClick={handleSave}>Save</Button>
      </div>
    </Popup>
  );
};

export default DaoSocialsPopup;
