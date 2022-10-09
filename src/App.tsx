import { useEffect } from 'react';
import React from 'react';
import Routing from 'root/router/routing';
import { selectPopupsActive } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import FastNotifications from 'components/FastNotifications';
import { toggleScroll } from 'utils/use';

const App = () => {
  const activePopups = useTypedSelector(selectPopupsActive);

  useEffect(() => {
    const isShowPopup = activePopups > 0;
    toggleScroll(!isShowPopup);
  }, [activePopups]);

  return (
    <React.Fragment>
      <FastNotifications />
      <Routing />
    </React.Fragment>
  );
};

export default App;
