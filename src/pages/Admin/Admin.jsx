import React from 'react';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import TrashIcon from '@ui/SVG/TrashIcon';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import './Admin.scss';
import Chart from '@components/_groups_/Admin/Chart/Chart';
import BlockCalendar from '@components/_groups_/Admin/BlockCalendar/BlockCalendar';
import Proposals from '@components/_groups_/Admin/Proposals/Proposals';
import Blogs from '@components/_groups_/Admin/Blogs/Blogs';
import Projects from '@components/_groups_/Admin/Projects/Projects';
import ContributorProfiles from '@components/_groups_/Admin/ContributorProfiles/ContributorProfiles';
import AboutDao from '@components/_groups_/Admin/AboutDao/AboutDao';
import Reviews from '@components/_groups_/Admin/Reviews/Reviews';
import ExpectedEvents from '@components/_groups_/Admin/ExpectedEvents/ExpectedEvents';
import RecentActivity from '@components/_groups_/Admin/RecentActivity/RecentActivity';
import Twitter from '@components/_groups_/Admin/Twitter/BlockTwitter';
import MonthlyPlan from '@components/_groups_/Admin/MonthlyPlan/MonthlyPlan';
import TotalBalance from '@components/_groups_/Admin/TotalBalance/TotalBalance';
import Tokens from '@components/_groups_/Admin/Tokens/Tokens';
import Transactions from '@components/_groups_/Admin/Transactions/Transactions';
import Portfolio from '@components/_groups_/Admin/Portfolio/Portfolio';
import Notifications from '@components/_groups_/Admin/NotificationCenter/Notifications';
import Discussions from '@components/_groups_/Admin/Discussions/Discussions';

const Admin = ({}) => {
  return (
    <div className="p-admin">
      <div className="container p-admin__container">
        <RouteHeader title="DAO1 Activity Dashboard">
          <div className="p-admin__header-right">
            <button className="p-admin__header-btn-remove">
              <TrashIcon />
            </button>
            <Button className="p-admin__header-btn-widget">
              <PlusIcon />
              Add Widget
            </Button>
          </div>
        </RouteHeader>
        <div className="p-admin__dashboard">
          <div className="p-admin__col p-admin__col_big">
            <Chart />
            <BlockCalendar />
            <Proposals />
            <Blogs />
            <Projects />
            <ContributorProfiles />
          </div>
          <div className="p-admin__col p-admin__col_medium">
            <AboutDao />
            <Reviews />
            <ExpectedEvents mini />
            <RecentActivity />
            <Twitter />
            <MonthlyPlan />
          </div>

          <div className="p-admin__col p-admin__col_medium">
            <TotalBalance />
            <Tokens />
          </div>
          <div className="p-admin__col p-admin__col_big">
            <Transactions />
          </div>

          <div className="p-admin__col p-admin__col_big">
            <Portfolio />
            <Notifications />
          </div>
          <div className="p-admin__col p-admin__col_medium">
            <Discussions />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
