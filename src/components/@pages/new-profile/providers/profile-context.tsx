import { useFetchProfile } from '../lib/hooks/use-fetch-profile';
import { createContext, useContext } from "react";

export const ProfileContext = createContext<ReturnType<typeof useFetchProfile>>({
    code: null,
    count: 0,
    loading: false,
    subdomain: null,
    totalDaos: 0,
    userData: undefined,
    updateData: () => {}
});

export const ProfileProvider = ({
    children
} : {
    children: React.ReactNode;
}) => {
    const value = useFetchProfile();

    return (
        <ProfileContext.Provider value={value}>
            {children}
        </ProfileContext.Provider>
    )
}

export const useProfile = () => {
    return useContext(ProfileContext);
}