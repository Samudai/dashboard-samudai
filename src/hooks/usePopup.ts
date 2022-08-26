import { useState } from 'react';

const usePopup = () => {
  const [activePopup, setActivePopup] = useState<boolean>(false);

  const handlePopupOpen = () => {
    setActivePopup(true);
  }

  const handlePopupClose = () => {
    setActivePopup(false);
  }

  const handlePopupToggle = () => {
    setActivePopup(!activePopup);
  };

  return { activePopup, handlePopupOpen, handlePopupClose, handlePopupToggle };
}

export default usePopup;