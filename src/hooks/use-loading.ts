import { useState, useEffect } from 'react';

export const useLoading = (delay = 1000) => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), delay);
    }, [])

    return loading;
}