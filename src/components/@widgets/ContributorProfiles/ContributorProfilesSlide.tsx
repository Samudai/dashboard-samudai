import React from 'react';
import { NavLink } from 'react-router-dom';

const ContributorProfilesSlide: React.FC<any> = ({
  idx,
  img,
  name,
  rating,
}) => {
  return (
    <div className="cb-profiles-slide">
      <div className="cb-profiles-slide__img">
        <img className="img-cover" src={img} alt="avatar" />
      </div>
      <h4 className="cb-profiles-slide__name">{name}</h4>
      <p className="cb-profiles-slide__rate">
        Rating <strong>{rating}</strong>
      </p>
      <NavLink to={`#${idx}`} className="cb-profiles-slide__profile-link">
        View Profile
      </NavLink>
    </div>
  );
};

export default ContributorProfilesSlide;
