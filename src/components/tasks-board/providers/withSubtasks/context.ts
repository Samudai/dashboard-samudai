import { createContext, useContext } from 'react';
import { TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import usePopup from 'hooks/usePopup';
import { RequiredFields } from 'components/@pages/projects/lib';

type PopupType<T = any> = {
    active: boolean;
    payload: T | null;
    open: (payload?: T) => void;
    toggle: (payload?: T) => void;
    close: () => void;
};

type SubtasksContextType = {
    subtaskState: PopupType;
    detailState: PopupType<TaskResponse>;
    subtaskDetailState: PopupType<RequiredFields & { title: string }>;
    assigneesState: PopupType;
};

const getState = () => ({
    active: false,
    payload: null,
    close: () => {},
    open: () => {},
    toggle: () => {},
});

export const SubtasksContext = createContext<SubtasksContextType>({
    subtaskState: getState(),
    detailState: getState(),
    subtaskDetailState: getState(),
    assigneesState: getState()
});

export const useSubtaskInitialValue = () => {
    const subtaskState = usePopup();
    const detailState = usePopup<TaskResponse>();
    const subtaskDetailState = usePopup<RequiredFields & { title: string }>();
    const assigneesState = usePopup();

    return {
        subtaskState,
        detailState,
        subtaskDetailState,
        assigneesState
    };
};

export const useSubtaskState = () => {
    const context = useContext(SubtasksContext);
    return context;
};
