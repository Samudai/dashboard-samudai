import { useCallback, useRef } from 'react';

type CallbackType<T> = (props: T) => void;

const useDelayedSearch = <T = any>(callback: CallbackType<T>, delay: number) => {
  const disabled = useRef<boolean>(false);

  const debounceCallback = useCallback(
    (props: T) => {
      if (disabled.current) {
        return;
      }
      disabled.current = true;
      callback(props);
      setTimeout(() => {
        disabled.current = false;
      }, delay);
    },
    [callback, delay],
  );

  return debounceCallback;
};

export default useDelayedSearch;
