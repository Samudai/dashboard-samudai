import React from 'react';
import { IRoute } from '../types';

export const settingRoutes: IRoute[] = [
  {
    path: '/settings/access-managment',
    component: React.lazy(() => import('pages/settings/access-managment')),
    sidebar: true,
    access: [],
  },
  {
    path: '/settings/token-gating',
    component: React.lazy(() => import('pages/settings/token-gating')),
    sidebar: true,
    access: [],
  },
  {
    path: '/settings/integrations',
    component: React.lazy(() => import('pages/settings/integrations')),
    sidebar: true,
    access: [],
  },
];
