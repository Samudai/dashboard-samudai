import { useState } from 'react';

const usePopup = () => {
  const [active, setActive] = useState<boolean>(false);

  const open = () => {
    setActive(true);
  }

  const close = () => {
    setActive(false);
  }

  const toggle = () => {
    setActive(!active);
  };

  return { active, open, close, toggle };
}

export default usePopup;