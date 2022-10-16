import { useState } from 'react';
import FileInput from 'ui/@form/FileInput/FileInput';
import GalleryIcon from 'ui/SVG/GalleryIcon';
import styles from '../styles/ProfilePicture.module.scss';

interface ProfilePictureProps {
  avatar: File | null;
  onChange: (file: File) => void;
}

const ProfilePicture: React.FC<ProfilePictureProps> = ({
  avatar,
  onChange
}) => {
  return (
    <div className={styles.root}>
      <h3 className={styles.title} data-role="title">
        Your profile picture
      </h3>
      <div className={styles.row}>
        <FileInput accept="images/*" className={styles.inputRoot} onChange={onChange}>
          <div className={styles.input}>
            <p className={styles.inputRounded}>
              <GalleryIcon />
            </p>
          </div>
          <p className={styles.inputText}>Upload</p>
        </FileInput>
        <p className={styles.or}>or</p>
        <button className={styles.inputRoot}>
          <div className={styles.input}>
            <p className={styles.inputRounded}>
              NFT
            </p>
          </div>
          <p className={styles.inputText}>Use NFT</p>
        </button>
      </div>
    </div>
  );
};

export default ProfilePicture;
