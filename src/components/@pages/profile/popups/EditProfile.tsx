import React, { useState } from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { ISkill } from 'utils/types/User';
import { toggleArrayItem } from 'utils/use';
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

  const handleChange = (name: keyof Omit<FormDataType, 'links'>) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [name]: e.target.value });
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
    setFormData({ ...formData, skills: formData.skills.filter(s => s.id !== skill.id) });
  };


  const handleAvatar = (file: File) => {
    setFormData({ ...formData, avatar: file });
  };

  return (
    <Popup className={styles.root} onClose={onClose}>
      <h2 className={styles.title}>Edit Profile</h2>
      <div className={styles.main}>
        <ProfilePicture   
          avatar={formData.avatar}  
          onChange={handleAvatar} 
        />
        <Input
          placeholder="Name"
          value={formData.name}
          onChange={handleChange('name')}
          title="Name"
          className={styles.input}
        />
        <Input
          placeholder="Username"
          value={formData.username}
          onChange={handleChange('username')}
          title="Username"
          className={styles.input}
        />
      </div>
      <div className={styles.extra}>
        <PorfolioLinks 
          links={formData.links} 
          onChange={handleLinks} 
        />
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
