import { useState } from 'react';
import clsx from 'clsx';
import usePopup from 'hooks/usePopup';
import UseOpensea from 'components/@popups/UseOpensea/UseOpensea';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import FileInput from 'ui/@form/FileInput/FileInput';
import GalleryIcon from 'ui/SVG/GalleryIcon';
import styles from '../styles/ProfilePicture.module.scss';

interface ProfilePictureProps {
    avatar: File | string | null;
    className?: string;
    onChange: (file: File) => void;
    handleNFT: (file: string) => void;
}

const ProfilePicture: React.FC<ProfilePictureProps> = ({
    avatar,
    className,
    onChange,
    handleNFT,
}) => {
    const openSea = usePopup();
    return (
        <div className={clsx(styles.root, className)}>
            <h3 className={styles.title} data-role="title">
                Your profile picture
            </h3>
            <div className={styles.row} data-role="row">
                <FileInput accept="image/*" className={styles.inputRoot} onChange={onChange}>
                    <div className={styles.input}>
                        <p className={styles.inputRounded}>
                            <div
                                className={clsx('setup-img__upload-img', {
                                    active: avatar instanceof File,
                                })}
                                data-analytics-click="upload_button"
                            >
                                <GalleryIcon />
                                {avatar instanceof File && (
                                    <img src={URL.createObjectURL(avatar)} alt="img" />
                                )}
                            </div>
                        </p>
                    </div>
                    <p className={styles.inputText}>Upload</p>
                </FileInput>
                <p className={styles.or}>or</p>
                <button
                    className={styles.inputRoot}
                    onClick={openSea.open}
                    data-analytics-click="nft_upload_button"
                >
                    <div className="setup-img__upload-block">
                        <div
                            className={clsx('setup-img__upload-img', {
                                active: typeof avatar === 'string',
                            })}
                        >
                            <GalleryIcon />
                            {typeof avatar === 'string' && <img src={avatar} alt="img" />}
                        </div>
                    </div>
                    <p className={styles.inputText}>Use NFT</p>
                </button>
            </div>
            <PopupBox active={openSea.active} onClose={openSea.close}>
                <UseOpensea handleNFT={handleNFT} onClose={openSea.close} />
            </PopupBox>
        </div>
    );
};

export default ProfilePicture;
