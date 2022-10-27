import React from 'react';
import { Outlet } from 'react-router-dom';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { getSettingsRoutes } from './utils/settings-routes';
// import styles from './index.module.scss';

interface SettingsProps {

}

const Settings: React.FC<SettingsProps> = (props) => {
  return (
    <SettingsLayout routes={getSettingsRoutes}>
      <Outlet />
    </SettingsLayout>
  );
}

export default Settings;