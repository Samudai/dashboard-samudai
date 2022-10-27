export const getSettingsRoutes = (daoid?: string): SettingsRoute[] => ([
  {
    name: 'Dao',
    baseUrl: '/' + daoid + '/settings/dao',
    initial: '/access-managment',
    paths: {
      Profile: '/',
      'Access Managment': '/access-managment',
      'Token Gating': '/token-gating',
      Payments: () => '/payments',
      Integrations: '/integrations',
      Departments: '/departments',
    },
  }, {
    name: 'Contributor',
    baseUrl: '/' + daoid + '/settings/contributor',
    initial: '/access-managment',
    paths: {
      Profile: '',
      'Connected Apss': '/apps'
    }
  }
]);

export type PathType = string | (() => string);

export type SettingsRoute = {
  name: string;
  baseUrl: string;
  initial: string;
  paths: Record<string, string | PathType>;
}