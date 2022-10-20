import React from 'react';
import { IRoute } from '../types';

export const settingRoutes: IRoute[] = [
  {
    path: '/:daoid/settings/access-managment',
    component: React.lazy(() => import('pages/settings/access-managment')),
    sidebar: true,
    access: [],
  },
  {
    path: '/:daoid/settings/token-gating',
    component: React.lazy(() => import('pages/settings/token-gating')),
    sidebar: true,
    access: [],
  },
  {
    path: '/:daoid/settings/integrations',
    component: React.lazy(() => import('pages/settings/integrations')),
    sidebar: true,
    access: [],
  },
  {
    path: '/:daoid/settings/departments',
    component: React.lazy(() => import('pages/settings/departments')),
    sidebar: true,
    access: [],
  },
];
