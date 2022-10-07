import { useEffect } from 'react';
import React from 'react';
import Routing from 'root/router/routing';
import { selectPopupsActive } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import { toggleScroll } from 'utils/use';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import CreateForm from 'components/@popups/CreateForm/CreateForm';

const App = () => {
  const activePopups = useTypedSelector(selectPopupsActive);

  useEffect(() => {
    const isShowPopup = activePopups > 0;
    toggleScroll(!isShowPopup);
  }, [activePopups]);

  return (
    <React.Fragment>
      {/* <PopupBox active={true}>
        <CreateForm />
      </PopupBox> */}
      <Routing />
    </React.Fragment>
  );
};

export default App;
