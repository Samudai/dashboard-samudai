import React, { useEffect } from 'react';

function BotsTemp() {
  useEffect(() => {
    window.opener = null;
    window.open('', '_self');
    window.close();
  }, []);
  return <div></div>;
}

export default BotsTemp;
