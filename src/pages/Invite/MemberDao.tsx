import React, { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { changeUrl, selectUrl } from 'store/features/common/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from 'styles/pages/pipeline-form.module.scss';

const MemberDao = () => {
  const loadUrl = useTypedSelector(selectUrl);
  const navigate = useNavigate();
  const dispatch = useTypedDispatch();
  const { inviteid } = useParams();
  useEffect(() => {
    localStorage.setItem('daomember', inviteid || '');
    window.open(window.location.origin + '/signup', '_self');
  }, []);

  return (
    <div className={styles.root}>
      <Loader />
    </div>
  );
};

export default MemberDao;
