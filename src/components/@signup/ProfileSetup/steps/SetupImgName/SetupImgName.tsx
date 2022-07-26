import React from 'react';
import { ChangeNameType } from '../../../types';
import clsx from 'clsx';
import { SignUpStateGetSet } from 'pages/SignUp/types';
import GalleryIcon from 'ui/SVG/GalleryIcon';
import './SetupImgName.scss';

const SetupImgName: React.FC<SignUpStateGetSet> = ({ state, setState }) => {
  const onChangeImageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const img = (e.target.files && e.target.files[0]) || null;
    setState((prev) => ({ ...prev, img }));
  };

  const onChangeName: ChangeNameType = ({ target: { value } }) => {
    setState((prev) => ({ ...prev, nickname: value }));
  };

  return (
    <React.Fragment>
      <h4 className="setup-img__title">Add your profile picture</h4>
      <div className="setup-img__upload">
        <button className="setup-img__upload-input">
          <label htmlFor="upload-image" className="setup-img__upload-block">
            <input
              type="file"
              name="file"
              id="upload-image"
              onChange={onChangeImageInput}
            />
            <div
              className={clsx('setup-img__upload-img', {
                active: state.img instanceof File,
              })}
            >
              <GalleryIcon />
              {state.img instanceof File && (
                <img src={URL.createObjectURL(state.img)} alt="img" />
              )}
            </div>
            <p className="setup-img__upload-text">Upload</p>
          </label>
        </button>
        <p className="setup-img__upload-or">or</p>
        <button className="setup-img__upload-input">
          <div className="setup-img__upload-block">
            <div
              className={clsx('setup-img__upload-img', {
                active: typeof state.img === 'string',
              })}
            >
              <GalleryIcon />
              {typeof state.img === "string" && (
                <img src={state.img} alt="img" />
              )}
            </div>
            <p className="setup-img__upload-text">Use NFT</p>

          </div>
        </button>
      </div>
      <h4 className="setup-img__title">Add Alias</h4>
    </React.Fragment>
  );
};

export default SetupImgName;
