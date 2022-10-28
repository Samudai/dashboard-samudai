import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { selectUserData } from 'store/features/user/slice';
import {
  useLazyGetDaoSocialsQuery,
  useUpdateDaoSocialsMutation,
} from 'store/services/Dashboard/dashboard';
import { useTypedSelector } from 'hooks/useStore';
import * as SocialIcons from 'ui/SVG/socials';
import SocialsItem from './SocialsItem';
import './DAOSocials.scss';

interface SocialsProps {
  className?: string;
  social?: {
    type: string;
    url: string;
  }[];
}

const Socials: React.FC<SocialsProps> = ({ className, social }) => {
  // const user = useTypedSelector(selectUserData);
  const [updateSocial] = useUpdateDaoSocialsMutation();
  const [socials, setSocials] = useState<any>({});

  useEffect(() => {
    const user: any = {};
    social?.forEach((val) => {
      user[val.type] = val.url;
    });
    setSocials(user);
  }, []);

  return (
    <div className={clsx('socials', className)}>
      <ul className="socials__list">
        <SocialsItem
          className="icon-discord"
          href={socials?.discord}
          icon={<SocialIcons.Discord />}
        />
        <SocialsItem
          className="icon-dribbble"
          href={socials?.twitter}
          icon={<SocialIcons.Twitter />}
        />
        <SocialsItem
          className="icon-discord"
          href={socials?.mirror}
          icon={<SocialIcons.Mirror />}
        />
        <SocialsItem className="icon-dribbble" href={socials?.website} icon={<></>} />
      </ul>
    </div>
  );
};
export default Socials;
