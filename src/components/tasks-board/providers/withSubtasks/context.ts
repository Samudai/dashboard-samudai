import usePopup from 'hooks/usePopup';
import { createContext, useContext } from 'react';

type SubtasksContextType = ReturnType<typeof usePopup>;

export const SubtasksContext = createContext<SubtasksContextType>({
    active: false,
    payload: null,
    close: () => {},
    open: () => {},
    toggle: () => {},
});

export const useSubtaskInitialValue = () => {
    const subtaskValue = usePopup();
    return subtaskValue;
}

export const useSubtaskState = () => {
    const context = useContext(SubtasksContext);
    return context;
}

