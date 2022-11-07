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
  social?: any;
}

const Socials: React.FC<SocialsProps> = ({ className, social }) => {
  // const user = useTypedSelector(selectUserData);
  const [updateSocial] = useUpdateDaoSocialsMutation();
  const [socials, setSocials] = useState<any>(social);

  useEffect(() => {
    setSocials(social);
  }, [social]);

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
          className={clsx(social?.mirror ? 'icon-mirror1' : 'icon-mirror')}
          href={socials?.mirror}
          icon={<SocialIcons.Mirror />}
        />
        <SocialsItem
          className="icon-dribbble"
          href={socials?.website}
          icon={<SocialIcons.Dribbble />}
        />
      </ul>
    </div>
  );
};
export default Socials;
