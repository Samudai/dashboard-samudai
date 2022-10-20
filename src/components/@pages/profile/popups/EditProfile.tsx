import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { changeProfilePicture } from 'store/features/common/slice';
import {
  useLazyCheckUserNameQuery,
  useUploadProfilePicMutation,
} from 'store/services/Login/login';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { toast } from 'utils/toast';
import { ISkill } from 'utils/types/User';
import { toggleArrayItem } from 'utils/use';
import { getMemberId } from 'utils/utils';
import EditProfileSkills from './EditProfileSkills';
import PorfolioLinks from './PorfolioLinks';
import ProfilePicture from './ProfilePicture';
import styles from '../styles/EditProfile.module.scss';

interface EditProfileProps {
  onClose?: () => void;
}

export interface FormDataLinksType {
  twitter: string;
  behance: string;
  dribbble: string;
  mirror: string;
}

interface FormDataType {
  name: string;
  username: string;
  links: FormDataLinksType;
  skills: ISkill[];
  avatar: File | null;
}

const EditProfile: React.FC<EditProfileProps> = ({ onClose }) => {
  const [getMemberDetails] = useGetMemberByIdMutation();
  const [checkUserName] = useLazyCheckUserNameQuery();
  const [isValid, setIsValid] = useState<boolean>(true);
  const [defaultUserName, setDefaultUserName] = useState<string>('');
  const [picUrl, setPicUrl] = useState<string>('');
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    username: '',
    skills: [],
    avatar: null,
    links: {
      twitter: '',
      behance: '',
      dribbble: '',
      mirror: '',
    },
  });
  const [uploadProfilePic] = useUploadProfilePicMutation();
  const dispatch = useTypedDispatch();
  // dispatch(changeProfilePicture({ profilePicture: res.data }));
  useEffect(() => {
    const fun = async () => {
      try {
        const res = await getMemberDetails({
          member: { type: 'member_id', value: getMemberId() },
        }).unwrap();
        setDefaultUserName(res.data?.member?.username || '');
        const socials: any = { twitter: '', behance: '', dribbble: '', mirror: '' };
        res.data?.socials?.forEach((val) => (socials[val.type] = val.url));
        const data: FormDataType = {
          name: res.data?.member?.name || '',
          username: res.data?.member?.username || '',
          skills: [],
          avatar: null,
          links: socials as FormDataLinksType,
        };
        setFormData(data);
        console.log(res);
      } catch (err: any) {
        toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
      }
    };
    fun();
  }, []);

  const handleChange = (name: keyof Omit<FormDataType, 'links'>) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [name]: e.target.value });
      if (name === 'username') {
        checkUserName(e.target.value.trim().toLowerCase())
          .unwrap()
          .then((res) => {
            setFormData({ ...formData, [name]: e.target.value });
            if (!res.data?.exist) setIsValid(true);
            else if (defaultUserName === e.target.value) setIsValid(true);
            else setIsValid(false);
          });
      }
    };
  };

  const handleLinks = (name: keyof FormDataLinksType) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, links: { ...formData.links, [name]: e.target.value } });
    };
  };

  const handleAddSkill = (skill: ISkill) => {
    setFormData({ ...formData, skills: [...formData.skills, skill] });
  };

  const handleRemoveSkill = (skill: ISkill) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s.id !== skill.id),
    });
  };

  const handleAvatar = (file: File) => {
    if (file!.size > 1000000) {
      toast('Failure', 5000, 'Please Select an Image less than 1MB', '')();
      return;
    }
    setFormData({ ...formData, avatar: file });
    const member_id = getMemberId();
    let imageData = new FormData();
    imageData.append('file', file!);
    imageData.append('memberId', member_id);
    imageData.append('typeOfProfilePicture', '0');
    imageData.append('nftProfilePicture', '');
    uploadProfilePic(imageData)
      .unwrap()
      .then((res) => {
        console.log(res);
        setPicUrl(res.data);
      })
      .catch((err) => {
        toast('Failure', 5000, 'Please Try Again', '')();
      });
  };

  return (
    <Popup className={styles.root} onClose={onClose}>
      <h2 className={styles.title}>Edit Profile</h2>
      <div className={styles.main}>
        <ProfilePicture avatar={formData.avatar} onChange={handleAvatar} />
        <Input
          placeholder="Name"
          value={formData.name}
          onChange={handleChange('name')}
          title="Name"
          className={styles.input}
        />
        <div>
          <Input
            placeholder="Username"
            value={formData.username}
            onChange={handleChange('username')}
            title="Username"
            className={styles.input}
          />
          {!isValid && (
            <h6 className="setup-img__title profile-setup__title">
              Please enter a different username
            </h6>
          )}
        </div>
      </div>
      <div className={styles.extra}>
        <PorfolioLinks links={formData.links} onChange={handleLinks} />
        <EditProfileSkills
          skills={formData.skills}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
        />
      </div>
      <div className={styles.controls}>
        <Button color="green" className={styles.saveBtn}>
          <span>Save</span>
        </Button>
      </div>
    </Popup>
  );
};

export default EditProfile;
