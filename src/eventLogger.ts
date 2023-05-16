// import React, { useEffect } from 'react';

const eventLogger = (WrappedComponent: React.ComponentType) => {
    //     const EventLoggerComponent = (props: any) => {
    //         useEffect(() => {
    //             const logEvent = (event: Event) => {
    //                 console.log('DOM Event:', event.type);
    //             };
    //             window.addEventListener('click', logEvent);
    //             window.addEventListener('keydown', logEvent);
    //             return () => {
    //                 window.removeEventListener('click', logEvent);
    //                 window.removeEventListener('keydown', logEvent);
    //             };
    //         }, []);
    //         return <WrappedComponent {...props} />;
    //     };
    //     return EventLoggerComponent;
};

export default eventLogger;
